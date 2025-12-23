import { db } from "../config/db.js";

export default {
    findAll() {
        return db.query("SELECT * FROM clientes");
    },

    findById(id) {
        return db.query(
            `
            SELECT c.*, 
            JSON_ARRAYAGG(
                JSON_OBJECT(
                    'nome', s.name,
                    'valor_parcela', cs.valor_parcela,
                    'quantidade_parcelas', cs.quantidade_parcelas,
                    'valor_total', cs.valor_total
                )
            ) AS contracted_plan
            FROM clientes c
            LEFT JOIN customer_services cs ON cs.customer_id = c.id
            LEFT JOIN services s ON s.id = cs.service_id
            WHERE c.id = ?
            GROUP BY c.id
        `,
            [id]
        );
    },

async create(data) {
    const fields = Object.keys(data).join(", ");
    const placeholders = Object.keys(data).map(() => "?").join(", ");
    const values = Object.values(data);

    const [result] = await db.query(
        `INSERT INTO clientes (${fields}) VALUES (${placeholders})`,
        values
    );

    return {
        id: result.insertId
    };
},

    update(id, data) {
        const fields = Object.keys(data)
            .map((key) => `${key} = ?`)
            .join(", ");
        const values = Object.values(data);

        return db.query(
            `UPDATE clientes SET ${fields} WHERE id = ?`,
            [...values, id]
        );
    },

    delete(id) {
        return db.query("DELETE FROM clientes WHERE id = ?", [id]);
    }
};
