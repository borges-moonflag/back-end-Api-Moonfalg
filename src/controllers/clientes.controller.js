import Clientes from "../models/clientes.model.js";

export default {
    async list(req, res) {
        const [rows] = await Clientes.findAll();
        res.json(rows);
    },

    async get(req, res) {
        const id = req.params.id;
        const [rows] = await Clientes.findById(id);
        res.json(rows[0] || {});
    },

async create(req, res) {
        try {
            const {
                company_name,
                cnpj,
                email
            } = req.body;

            // 🔴 validação mínima
            if (!company_name || !email) {
                return res.status(400).json({
                    error: "company_name e email são obrigatórios"
                });
            }

            // 🔍 valida CNPJ (se enviado)
            if (cnpj) {
                const [cnpjExists] = await Clientes.findByCnpj(cnpj);

                if (cnpjExists.length > 0) {
                    return res.status(409).json({
                        exists: true,
                        id: cnpjExists[0].id,
                        message: "Cliente já existe com este CNPJ"
                    });
                }
            }

            // 🔍 valida nome da empresa
            const [nameExists] = await Clientes.findByCompanyName(company_name);

            if (nameExists.length > 0) {
                return res.status(409).json({
                    exists: true,
                    id: nameExists[0].id,
                    message: "Cliente já existe com este nome"
                });
            }

            // ✅ cria cliente
            const [result] = await Clientes.create(req.body);

            return res.status(201).json({
                exists: false,
                id: result.insertId,
                message: "Cliente criado com sucesso"
            });

        } catch (error) {
            console.error("Erro ao criar cliente:", error);

            return res.status(500).json({
                error: "Erro interno ao criar cliente"
            });
        }
    },

    async update(req, res) {
        await Clientes.update(req.params.id, req.body);
        res.json({ message: "Cliente atualizado com sucesso" });
    },

    async delete(req, res) {
        await Clientes.delete(req.params.id);
        res.json({ message: "Cliente removido com sucesso" });
    }
};
