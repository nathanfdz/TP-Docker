// src/routes/gameConfig.routes.js
import express from "express";
import { getConfig, upsertConfig } from "../controllers/gameConfig.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Toutes les routes protégées
router.use(isAuthenticated);

router.get("/:gameId", getConfig);
router.post("/:gameId", upsertConfig);

export default router;
