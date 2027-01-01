import pool from "../config/database.js";
import bcrypt from "bcrypt";
import sendOTP from "./sendotp.service.js";
import jwt from "jsonwebtoken";

const CreateAccount = async (data) => {
    const { account_name, account_email, passwords } = data;

    // Check agent
    const AgentExist = await pool.query(
        `SELECT id_agent FROM Agents WHERE email = $1`,
        [account_email]
    );

    // Check admin
    const AdminExist = await pool.query(
        `SELECT id_admin FROM Admins WHERE email_admin = $1`,
        [account_email]
    );

    if (AgentExist.rows.length === 0 && AdminExist.rows.length === 0) {
        throw new Error("Vous devez être inscrit au préalable.");
    }

    if (AgentExist.rows.length !== 0 && AdminExist.rows.length !== 0) {
        throw new Error("Impossible d'identifier le propriétaire du compte.");
    }

    // Check existing account
    const existingAccount = await pool.query(
        `SELECT id_account
         FROM Accounts
         WHERE account_email = $1`,
        [account_email]
    );

    if (existingAccount.rows.length !== 0) {
        throw new Error("Cette adresse e-mail est déjà associée à un compte.");
    }

    // Hash password before temporary storage
    const passwordHash = await bcrypt.hash(passwords, 10);

    // Send OTP and temporarily save account information
    await sendOTP(account_email, account_name, passwordHash);

    return true;
};

const login = async (data) => {
    const { account_email, passwords } = data;

    const user = await pool.query(
        `SELECT * FROM accounts WHERE account_email = $1`,
        [account_email]
    );

    if (user.rows.length === 0) {
        throw new Error("Adresse email ou mot de passe incorrect.")
    }

    const passwordVerify = await bcrypt.compare(
        passwords,
        user.rows[0].passwords
    );

    if (!passwordVerify) {
        throw new Error("Adresse email ou mot de passe incorrect.")
    }

    const token = jwt.sign(
        {
            id_account: user.rows[0].id_account,
            account_email: user.rows[0].account_email,
            account_role: user.rows[0].account_role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    )

    return {
        user: {
            account_id: user.rows[0].id_account,
            account_email: user.rows[0].account_email,
            account_role: user.rows[0].account_role
        },
        token
    };
}
export const serviceAuth = {
    CreateAccount,
    login
};