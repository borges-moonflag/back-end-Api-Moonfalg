import { Router } from "express";
import controller from "../controllers/customerServices.controller.js";

const router = Router();

router.post("/", controller.create);
router.get("/:customer_id", controller.listByCustomer);
router.delete("/:id", controller.delete);

export default router;
