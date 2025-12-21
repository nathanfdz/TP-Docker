import express from "express";
import { createGame, deleteGame, getGame, listGames, updateGame } from "../controllers/games.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Games
 *   description: Gestion des jeux vidéo
 */

/**
 * @swagger
 * /games:
 *   get:
 *     summary: Liste tous les jeux disponibles
 *     tags: [Games]
 *     responses:
 *       200:
 *         description: Liste des jeux
 */
router.get("/", listGames);

/**
 * @swagger
 * /games/{id}:
 *   get:
 *     summary: Récupère les détails d’un jeu
 *     tags: [Games]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID du jeu
 *     responses:
 *       200:
 *         description: Détails du jeu
 *       404:
 *         description: Jeu non trouvé
 */
router.get("/:id", getGame);

router.use(isAuthenticated);

/**
 * @swagger
 * /games:
 *   post:
 *     summary: Ajoute un nouveau jeu (authentifié)
 *     tags: [Games]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: FIFA 26
 *               slug:
 *                 type: string
 *                 example: fifa-26
 *               short_description:
 *                 type: string
 *                 example: Jeu de football nouvelle génération
 *     responses:
 *       201:
 *         description: Jeu ajouté avec succès
 */
router.post("/", createGame);

/**
 * @swagger
 * /games/{id}:
 *   put:
 *     summary: Met à jour un jeu existant
 *     tags: [Games]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               short_description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Jeu mis à jour
 */
router.put("/:id", updateGame);

/**
 * @swagger
 * /games/{id}:
 *   delete:
 *     summary: Supprime un jeu
 *     tags: [Games]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: Jeu supprimé
 */
router.delete("/:id", deleteGame);

export default router;
