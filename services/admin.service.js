import pool from "../config/database.js";

const CreateAdmin = async(data) => {
    const {admin_name, email_admin, admin_role, status} = data;
    const Admin = await pool.query(
        'INSERT INTO Admins (admin_name, email_admin, admin_role, status)'+
        'VALUES ($1, $2, $3, $4) RETURNING *',
        [admin_name, email_admin, admin_role, status]
    );

    return Admin.rows;
}

const GetAllAdmin = async() => {
    const Admin = await pool.query(
        'SELECT * FROM Admins ORDER BY id_admin'
    );
    if(Admin.rows.length === 0) {
        throw new Error("Pas d'enregistrement")
    }
    return Admin.rows;
}

const GetAdminByID = async(id) => {
    const Admin = await pool.query(
        'SELECT * FROM Admins WHERE id_admin = $1',
        [id]
    );
    if(Admin.rows.length === 0) {
        throw new Error("Aucun élément trouvé")
    }
    return Admin.rows[0];
}

const UpdateAdmin = async(data) => {
    const {admin_name, email_admin, admin_role, status, id} = data;
    const adminExist = await pool.query(
        'SELECT * FROM Admins WHERE id_admin = $1',
        [id]
    );
    if(adminExist.rows.length === 0) {
        throw new Error("Aucun élément trouvé")
    }
    const Admin = await pool.query(
        'UPDATE Admins SET admin_name = $1, email_admin = $2, admin_role = $3, status = $4 WHERE id_admin = $5 RETURNING *',
        [admin_name, email_admin, admin_role, status, id]
    );
    return Admin.rows;
}

const DeleteAdmin = async(id) => {
    const adminExist = await pool.query(
        'SELECT * FROM Admins WHERE id_admin = $1',[id]
    );
    if(adminExist.rows.length === 0) {
        throw new Error("Aucun élément trouvé")
    }
    const Admin = await pool.query(
        'DELETE FROM Admins WHERE id_admin = $1',[id]
    );
    return Admin.rows[0];
}
export const serviceAdmin = {
    CreateAdmin,
    GetAllAdmin,
    GetAdminByID,
    UpdateAdmin,
    DeleteAdmin
}