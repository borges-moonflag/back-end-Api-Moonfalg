import { Router } from "express";
import {
  createSquad,
  getSquads,
  getSquadById,
  updateSquad,
  deleteSquad
} from "../controllers/squads.controller.js";

const router = Router();

router.get("/", getSquads);
router.get("/:id", getSquadById);
router.post("/", createSquad);
router.put("/:id", updateSquad);
router.delete("/:id", deleteSquad);

export default router;
