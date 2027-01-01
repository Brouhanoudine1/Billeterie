import transporter from "../config/mailer.js";
import pool from "../config/database.js";
import { randomInt } from "node:crypto";
import bcrypt from "bcrypt";

const sendOTP = async (email, accountName, passwordHash) => {
    const OTP = randomInt(100000, 1000000).toString();
    const OTPHash = await bcrypt.hash(OTP, 10);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const client = await pool.connect();
    let transactionOpen = false;

    try {
        await client.query("BEGIN");
        transactionOpen = true;

        await client.query(
            `SELECT pg_advisory_xact_lock(hashtext($1))`,
            [email]
        );

        const verification = await client.query(
            `SELECT last_sent_at, send_count, window_started_at
             FROM AccountVerifications
             WHERE email = $1
             FOR UPDATE`,
            [email]
        );

        if (verification.rows.length > 0) {
            const record = verification.rows[0];
            const now = Date.now();

            if (record.last_sent_at) {
                const elapsed = now - new Date(record.last_sent_at).getTime();

                if (elapsed < 60 * 1000) {
                    throw new Error("Veuillez attendre 60 secondes avant de demander un nouveau code.");
                }
            }

            if (record.window_started_at) {
                const elapsed = now - new Date(record.window_started_at).getTime();

                if (elapsed < 15 * 60 * 1000 && record.send_count >= 5) {
                    throw new Error("Vous avez atteint la limite de 5 envois en 15 minutes.");
                }
            }
        }

        await client.query(
            `INSERT INTO AccountVerifications
            (email, otp_hash, expires_at, verified_at,
             last_sent_at, send_count, window_started_at,
             attempt_count, account_name, password_hash)
            VALUES ($1, $2, $3, NULL, CURRENT_TIMESTAMP,
                    1, CURRENT_TIMESTAMP, 0, $4, $5)
            ON CONFLICT (email)
            DO UPDATE SET
                otp_hash = EXCLUDED.otp_hash,
                expires_at = EXCLUDED.expires_at,
                verified_at = NULL,
                last_sent_at = CURRENT_TIMESTAMP,
                send_count = CASE
                    WHEN AccountVerifications.window_started_at IS NULL
                    OR AccountVerifications.window_started_at <
                       CURRENT_TIMESTAMP - INTERVAL '15 minutes'
                    THEN 1
                    ELSE AccountVerifications.send_count + 1
                END,
                window_started_at = CASE
                    WHEN AccountVerifications.window_started_at IS NULL
                    OR AccountVerifications.window_started_at <
                       CURRENT_TIMESTAMP - INTERVAL '15 minutes'
                    THEN CURRENT_TIMESTAMP
                    ELSE AccountVerifications.window_started_at
                END,
                attempt_count = 0,
                account_name = EXCLUDED.account_name,
                password_hash = EXCLUDED.password_hash`,
            [email, OTPHash, expiresAt, accountName, passwordHash]
        );

        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: "Vérification de votre adresse e-mail",
            text: `Votre code de vérification est : ${OTP}. Il expire dans 5 minutes.`
        });

        await client.query("COMMIT");
        transactionOpen = false;

        return true;

    } catch (error) {
        if (transactionOpen) {
            await client.query("ROLLBACK");
        }

        throw error;

    } finally {
        client.release();
    }
};

export default sendOTP;