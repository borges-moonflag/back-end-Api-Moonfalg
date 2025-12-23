import CustomerServices from "../models/customerServices.model.js";

export default {
    async create(req, res) {
        await CustomerServices.create(req.body);
        res.json({ message: "Serviço vinculado ao cliente com sucesso" });
    },

    async listByCustomer(req, res) {
        const customer_id = req.params.customer_id;
        const [rows] = await CustomerServices.findByCustomer(customer_id);
        res.json(rows);
    },

    async delete(req, res) {
        const id = req.params.id;
        await CustomerServices.delete(id);
        res.json({ message: "Serviço removido do cliente" });
    }
};
