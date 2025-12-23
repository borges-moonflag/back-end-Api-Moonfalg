import { db } from "../config/db.js";

export default {
    findAll() {
        return db.query("SELECT * FROM services");
    },

    findById(id) {
        return db.query("SELECT * FROM services WHERE id = ?", [id]);
    },

    create({ name }) {
        return db.query(
            "INSERT INTO services (name) VALUES (?)",
            [name]
        );
    },

    update(id, data) {
        const fields = Object.keys(data)
            .map(key => `${key} = ?`)
            .join(", ");
        const values = Object.values(data);

        return db.query(
            `UPDATE services SET ${fields} WHERE id = ?`,
            [...values, id]
        );
    },

    delete(id) {
        return db.query(
            "DELETE FROM services WHERE id = ?",
            [id]
        );
    }
};
