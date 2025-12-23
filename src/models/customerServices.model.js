import { db } from "../config/db.js";

export default {
    create({ customer_id, service_id, valor_parcela, quantidade_parcelas, valor_total }) {
        return db.query(
            `
            INSERT INTO customer_services 
            (customer_id, service_id, valor_parcela, quantidade_parcelas, valor_total)
            VALUES (?, ?, ?, ?, ?)
        `,
            [customer_id, service_id, valor_parcela, quantidade_parcelas, valor_total]
        );
    },

    findByCustomer(customer_id) {
        return db.query(
            `
            SELECT cs.*, s.name AS service_name
            FROM customer_services cs
            LEFT JOIN services s ON s.id = cs.service_id
            WHERE customer_id = ?
        `,
            [customer_id]
        );
    },

    delete(id) {
        return db.query("DELETE FROM customer_services WHERE id = ?", [id]);
    }
};
