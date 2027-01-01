import pool from "../config/database.js";
import sendOTP from "./sendotp.service.js";

const resendOTP = async (email) => {
    const verification = await pool.query(
        `SELECT account_name, password_hash
         FROM AccountVerifications
         WHERE email = $1`,
        [email]
    );

    if (verification.rows.length === 0) {
        throw new Error(
            "Aucune demande de vérification trouvée pour cette adresse e-mail."
        );
    }

    const { account_name, password_hash } = verification.rows[0];

    await sendOTP(email, account_name, password_hash);

    return true;
};

export default resendOTP;
