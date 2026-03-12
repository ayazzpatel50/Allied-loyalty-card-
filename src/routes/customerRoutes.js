import { Router } from "express";
import {
  createCustomerHandler,
  listCustomersHandler,
  getCustomerDetailHandler
} from "../controllers/customerController.js";

const router = Router();

router.post("/", createCustomerHandler);
router.get("/", listCustomersHandler);
router.get("/:id", getCustomerDetailHandler);

export default router;
