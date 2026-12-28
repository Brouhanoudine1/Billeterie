import pool from "../config/database.js";

const CreateBus = async(data) => {
    const { registrer_number, capacity, status } = data;

    const Bus = await pool.query(
        `INSERT INTO Bus (registrer_number, capacity, status) VALUES ($1, $2, $3) RETURNING *`,
        [registrer_number, capacity, status]
    );

    return Bus.rows[0];
}
const GetAllBus = async() => {
    const Bus = pool.query(
        'SELECT * FROM Bus ORDER BY id_bus'
    );
    return (await Bus).rows;
}

const GetBusByID = async(id) => {
    const Bus = await pool.query(
        'SELECT * FROM Bus WHERE id_bus = $1',
        [id]
    );
    if(Bus.rows.length === 0) {
        throw new Error("Aucun Bus trouvé")
    }
    return Bus.rows[0];
}

const UpdateBus = async(data) => {
    const {registrer_number, capacity, status, id} = data
    const BusExist = await pool.query(
        'SELECT * FROM Bus WHERE id_bus = $1',
        [id]
    );
    if(BusExist.rows.length === 0) {
        throw new Error("Aucun Bus trouvé")
    }

    const Bus = await pool.query(
        "UPDATE Bus SET registrer_number = $1, capacity = $2, status = $3 WHERE id_bus = $4 RETURNING *",
        [registrer_number, capacity, status, id]
    );
    return Bus.rows[0];
}

const DeleteBus = async(id) => {
    const BusExist = await pool.query(
        'SELECT * FROM Bus WHERE id_bus = $1',
        [id]
    );
    if(BusExist.rows.length === 0) {
        throw new Error("Aucun Bus trouvé")
    }
    const Bus = await pool.query(
        "DELETE FROM Bus WHERE id_bus = $1",
        [id]
    );
    return Bus.rows[0];
}
export const serviceBus = {
    CreateBus,
    GetAllBus,
    GetBusByID,
    UpdateBus,
    DeleteBus
}