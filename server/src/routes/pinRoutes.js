import express from "express";
import { setupPin } from "../controllers/pinController.js";

const router = express.Router();

router.post("/setup", setupPin);

export default router;
