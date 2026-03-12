import { Router } from "express";
import { addStampHandler, getCardHandler } from "../controllers/loyaltyController.js";

const router = Router();

router.post("/stamp/:id", addStampHandler);
router.get("/card/:id", getCardHandler);

export default router;
