import CustomerSquads from "../models/customerSquads.model.js";

export default {
    async create(req, res) {
        await CustomerSquads.create(req.body);
        res.json({ message: "Squad vinculada ao cliente com sucesso" });
    },

    async listByCustomer(req, res) {
        const customer_id = req.params.customer_id;
        const [rows] = await CustomerSquads.findByCustomer(customer_id);
        res.json(rows);
    },

    async delete(req, res) {
        const id = req.params.id;
        await CustomerSquads.delete(id);
        res.json({ message: "Squad removida do cliente" });
    }
};
