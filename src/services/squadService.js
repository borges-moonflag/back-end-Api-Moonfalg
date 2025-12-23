import { db } from "../config/db.js";

async function create(data) {
    const sql = `
        INSERT INTO squads (name)
        VALUES (?)
    `;
    const [result] = await db.execute(sql, [data.name]);

    return { id: result.insertId, ...data };
}

async function findAll() {
    const [rows] = await db.execute(`SELECT * FROM squads`);
    return rows;
}

async function findById(id) {
    const [rows] = await db.execute(`SELECT * FROM squads WHERE id = ?`, [id]);
    return rows[0] || null;
}

async function update(id, data) {
    const sql = `
        UPDATE squads SET name = ?
        WHERE id = ?
    `;
    const [result] = await db.execute(sql, [data.name, id]);

    if (result.affectedRows === 0) return null;

    return { id, ...data };
}

async function remove(id) {
    const sql = `DELETE FROM squads WHERE id = ?`;
    const [result] = await db.execute(sql, [id]);

    return result.affectedRows > 0;
}

export default {
    create,
    findAll,
    findById,
    update,
    remove
};
