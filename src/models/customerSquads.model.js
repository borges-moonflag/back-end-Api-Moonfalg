import { db } from "../config/db.js";

export default {
    create({ customer_id, squad_id }) {
        return db.query(
            `
            INSERT INTO customer_squads 
            (customer_id, squad_id)
            VALUES (?, ?)
        `,
            [customer_id, squad_id]
        );
    },

    findByCustomer(customer_id) {
        return db.query(
            `
            SELECT cs.*, s.name AS squad_name
            FROM customer_squads cs
            LEFT JOIN squads s ON s.id = cs.squad_id
            WHERE customer_id = ?
        `,
            [customer_id]
        );
    },

    delete(id) {
        return db.query("DELETE FROM customer_squads WHERE id = ?", [id]);
    }
};
