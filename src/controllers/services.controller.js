import Services from "../models/services.model.js";

export default {
    async list(req, res) {
        const [rows] = await Services.findAll();
        res.json(rows);
    },

    async get(req, res) {
        const id = req.params.id;
        const [rows] = await Services.findById(id);
        res.json(rows[0] || {});
    },

    async create(req, res) {
        await Services.create(req.body);
        res.json({ message: "Serviço criado com sucesso" });
    },

    async update(req, res) {
        await Services.update(req.params.id, req.body);
        res.json({ message: "Serviço atualizado com sucesso" });
    },

    async delete(req, res) {
        await Services.delete(req.params.id);
        res.json({ message: "Serviço removido com sucesso" });
    }
};
