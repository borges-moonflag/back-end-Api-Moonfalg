import squadService from "../services/squadService.js";

export async function createSquad(req, res) {
  try {
    const squad = await squadService.create(req.body);
    res.status(201).json(squad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getSquads(req, res) {
  try {
    const squads = await squadService.findAll();
    res.status(200).json(squads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getSquadById(req, res) {
  try {
    const squad = await squadService.findById(req.params.id);

    if (!squad) {
      return res.status(404).json({ message: "Squad não encontrado" });
    }

    res.status(200).json(squad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function updateSquad(req, res) {
  try {
    const squad = await squadService.update(req.params.id, req.body);

    if (!squad) {
      return res.status(404).json({ message: "Squad não encontrado" });
    }

    res.status(200).json(squad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function deleteSquad(req, res) {
  try {
    const success = await squadService.remove(req.params.id);

    if (!success) {
      return res.status(404).json({ message: "Squad não encontrado" });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
