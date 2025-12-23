import { db } from "../config/db.js";

export const findClienteByCnpj = async (cnpj) => {
  const [rows] = await db.query(
    "SELECT id FROM clientes WHERE cnpj = ? LIMIT 1",
    [cnpj]
  );
  return rows[0];
};

export const findClienteByCompanyName = async (companyName) => {
  const [rows] = await db.query(
    "SELECT id FROM clientes WHERE company_name = ? LIMIT 1",
    [companyName]
  );
  return rows[0];
};

export const createCliente = async (req, res) => {
  try {
    const {
      company_name,
      fantasy_name,
      cnpj,
      contact_person,
      phone_number,
      url_website,
      email,
      address,
      total_value,
      project_start,
      financial_due_date,
      installments,
      lead_source
    } = req.body;

    // 🔴 validação mínima obrigatória
    if (!company_name || !email) {
      return res.status(400).json({
        error: "company_name e email são obrigatórios"
      });
    }

    // 🔍 1️⃣ checar CNPJ (se existir)
    if (cnpj) {
      const [cnpjExists] = await db.query(
        "SELECT id FROM clientes WHERE cnpj = ? LIMIT 1",
        [cnpj]
      );

      if (cnpjExists.length > 0) {
        return res.status(409).json({
          error: "Cliente já existe com este CNPJ",
          customer_id: cnpjExists[0].id
        });
      }
    }

    // 🔍 2️⃣ checar nome da empresa
    const [nameExists] = await db.query(
      "SELECT id FROM clientes WHERE company_name = ? LIMIT 1",
      [company_name]
    );

    if (nameExists.length > 0) {
      return res.status(409).json({
        error: "Cliente já existe com este nome",
        customer_id: nameExists[0].id
      });
    }

    // ✅ inserir cliente
    const [result] = await db.query(
      `
      INSERT INTO clientes (
        company_name,
        fantasy_name,
        cnpj,
        contact_person,
        phone_number,
        url_website,
        email,
        address,
        total_value,
        project_start,
        financial_due_date,
        installments,
        lead_source,
        active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, true)
      `,
      [
        company_name,
        fantasy_name,
        cnpj,
        contact_person,
        phone_number,
        url_website,
        email,
        address,
        total_value,
        project_start,
        financial_due_date,
        installments,
        lead_source
      ]
    );

    return res.status(201).json({
      id: result.insertId,
      message: "Cliente criado com sucesso"
    });

  } catch (error) {
    console.error("Erro ao criar cliente:", error);
    return res.status(500).json({
      error: "Erro interno ao criar cliente"
    });
  }
};