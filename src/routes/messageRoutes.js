import { Router } from "express";
import {
  sendBroadcastHandler,
  sendSingleHandler
} from "../controllers/messageController.js";

const router = Router();

router.post("/broadcast", sendBroadcastHandler);
router.post("/single/:id", sendSingleHandler);

export default router;
