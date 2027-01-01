import pool from "../config/database.js";
import bcrypt from "bcrypt";

const verifyOTP = async (email, OTP) => {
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
            `SELECT otp_hash, expires_at, attempt_count,
                    account_name, password_hash
             FROM AccountVerifications
             WHERE email = $1
             FOR UPDATE`,
            [email]
        );

        if (verification.rows.length === 0) {
            throw new Error("Aucun code de vérification trouvé.");
        }

        const record = verification.rows[0];

        if (new Date(record.expires_at).getTime() < Date.now()) {
            throw new Error("Ce code de vérification a expiré.");
        }

        if (record.attempt_count >= 5) {
            throw new Error("Nombre maximal de tentatives atteint.");
        }

        const isValidOTP = await bcrypt.compare(OTP, record.otp_hash);

        if (!isValidOTP) {
            await client.query(
                `UPDATE AccountVerifications
                 SET attempt_count = attempt_count + 1
                 WHERE email = $1`,
                [email]
            );

            await client.query("COMMIT");
            transactionOpen = false;

            throw new Error("Le code de vérification est incorrect.");
        }

        // Recheck account owner
        const AgentExist = await client.query(
            `SELECT id_agent FROM Agents WHERE email = $1`,
            [email]
        );

        const AdminExist = await client.query(
            `SELECT id_admin FROM Admins WHERE email_admin = $1`,
            [email]
        );

        if (AgentExist.rows.length === 0 && AdminExist.rows.length === 0) {
            throw new Error("Vous devez être inscrit au préalable.");
        }

        if (AgentExist.rows.length !== 0 && AdminExist.rows.length !== 0) {
            throw new Error("Impossible d'identifier le propriétaire du compte.");
        }

        const existingAccount = await client.query(
            `SELECT id_account
             FROM Accounts
             WHERE account_email = $1`,
            [email]
        );

        if (existingAccount.rows.length !== 0) {
            throw new Error("Cette adresse e-mail est déjà associée à un compte.");
        }

        let accountRole;
        let adminID = null;
        let agentID = null;

        if (AdminExist.rows.length !== 0) {
            accountRole = "admin";
            adminID = AdminExist.rows[0].id_admin;
        } else {
            accountRole = "agent";
            agentID = AgentExist.rows[0].id_agent;
        }

        const Account = await client.query(
            `INSERT INTO Accounts
            (id_admin, id_agent, account_name, account_email,
             passwords, account_role)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING id_account, id_admin, id_agent,
                      account_name, account_email, account_role`,
            [
                adminID,
                agentID,
                record.account_name,
                email,
                record.password_hash,
                accountRole
            ]
        );

        // Delete the used verification record
        await client.query(
            `DELETE FROM AccountVerifications
             WHERE email = $1`,
            [email]
        );

        await client.query("COMMIT");
        transactionOpen = false;

        return Account.rows[0];

    } catch (error) {
        if (transactionOpen) {
            await client.query("ROLLBACK");
        }

        throw error;

    } finally {
        client.release();
    }
};

export default verifyOTP;