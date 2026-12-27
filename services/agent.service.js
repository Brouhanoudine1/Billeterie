import pool from "../config/database.js";

// Create New Agent
const CreateAgent = async (data) => {
    const { firstname, lastname, phone, email, status } = data;

    const result = await pool.query(`
        INSERT INTO Agents (firstname, lastname, phone, email, status)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [firstname, lastname, phone, email, status]
    );

    return result.rows[0];
}

// Get All Agents
const GetAllAgents = async () => {
    const Agents = await pool.query(
        'SELECT * FROM Agents'
    );

    return Agents.rows;
}
// Get Agent By ID
const GetAgentByID = async (id) => {
    const Agent = await pool.query(
        `SELECT * FROM Agents WHERE id_agent = $1`,
        [id]
    );
    if (Agent.rows.length === 0) {
        throw new Error("Aucun agent trouvé")
    }
    return Agent.rows[0];
}

// Update Agent information
const UpdateAgent = async (data) => {

    const { firstname, lastname, phone, email, status, id } = data;
    const OldAgent = await pool.query("SELECT * FROM Agents WHERE id_agent = $1", [id]);
    if (OldAgent.rows.length === 0) {
        throw new Error("Aucun agent trouvé")
    }

    const Agent = await pool.query(
        `UPDATE Agents
            SET firstname = $1, lastname = $2, phone = $3,
            email = $4, status = $5 WHERE id_agent = $6 RETURNING *`,
        [firstname, lastname, phone, email, status, id]
    );
    return Agent.rows[0];

}

// Delete Agent
const DeleteAgent = async(id) => {
    const AgentExist = await pool.query('SELECT * FROM Agents WHERE id_agent = $1', [id]);
    if(AgentExist.rows.length === 0) {
        throw new Error("Aucun agent trouvée !")
    }
    const Agent = await pool.query('DELETE FROM Agents WHERE id_agent = $1', [id]);
    return Agent.rows[0];
}
export const ServiceAgent = {
    CreateAgent,
    GetAllAgents,
    GetAgentByID,
    UpdateAgent,
    DeleteAgent
}