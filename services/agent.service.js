
import pool from "../config/database.js";

// Create New Agent
const CreateAgent = async (data) => {
    const { firstname, lastname, phone, email, status } = data;

    const existingAgent = await pool.query(
        `SELECT id_agent, phone, email
         FROM Agents
         WHERE phone = $1 OR email = $2`,
        [phone, email]
    );

    if (existingAgent.rows.length > 0) {
        const phoneExists = existingAgent.rows.some(
            (agent) => agent.phone === phone
        );

        const emailExists = existingAgent.rows.some(
            (agent) => agent.email === email
        );

        if (phoneExists) {
            throw new Error("Ce numéro de téléphone est déjà utilisé.");
        }

        if (emailExists) {
            throw new Error("Cette adresse e-mail est déjà utilisée.");
        }
    }

    const result = await pool.query(
        `INSERT INTO Agents (firstname, lastname, phone, email, status)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [firstname, lastname, phone, email, status]
    );

    return result.rows[0];
};

// Get All Agents
const GetAllAgents = async () => {
    const Agents = await pool.query(
        "SELECT * FROM Agents"
    );

    return Agents.rows;
};

// Get Agent By ID
const GetAgentByID = async (id) => {
    const Agent = await pool.query(
        `SELECT * FROM Agents WHERE id_agent = $1`,
        [id]
    );

    if (Agent.rows.length === 0) {
        throw new Error("Aucun agent trouvé.");
    }

    return Agent.rows[0];
};

// Update Agent Information
const UpdateAgent = async (data) => {
    const { firstname, lastname, phone, email, status, id } = data;

    const OldAgent = await pool.query(
        `SELECT * FROM Agents WHERE id_agent = $1`,
        [id]
    );

    if (OldAgent.rows.length === 0) {
        throw new Error("Aucun agent trouvé.");
    }

    const existingAgent = await pool.query(
        `SELECT id_agent, phone, email
         FROM Agents
         WHERE (phone = $1 OR email = $2)
         AND id_agent != $3`,
        [phone, email, id]
    );

    if (existingAgent.rows.length > 0) {
        throw new Error(
            "Ce numéro de téléphone ou cette adresse e-mail est déjà utilisé."
        );
    }

    const Agent = await pool.query(
        `UPDATE Agents
         SET firstname = $1,
             lastname = $2,
             phone = $3,
             email = $4,
             status = $5
         WHERE id_agent = $6
         RETURNING *`,
        [firstname, lastname, phone, email, status, id]
    );

    return Agent.rows[0];
};

// Delete Agent
const DeleteAgent = async (id) => {
    const Agent = await pool.query(
        `DELETE FROM Agents
         WHERE id_agent = $1
         RETURNING *`,
        [id]
    );

    if (Agent.rows.length === 0) {
        throw new Error("Aucun agent trouvé.");
    }

    return Agent.rows[0];
};

export const ServiceAgent = {
    CreateAgent,
    GetAllAgents,
    GetAgentByID,
    UpdateAgent,
    DeleteAgent
};
