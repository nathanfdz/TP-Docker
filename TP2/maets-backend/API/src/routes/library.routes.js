import { Router } from "express";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import { listLibrary, addGameToLibrary, removeGameFromLibrary } from "../controllers/library.controller.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Library
 *   description: Gestion de la librairie personnelle des utilisateurs
 */

router.use(isAuthenticated);

/**
 * @swagger
 * /me/library:
 *   get:
 *     summary: Liste les jeux dans la librairie de l’utilisateur
 *     tags: [Library]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des jeux de l'utilisateur
 */
router.get("/", listLibrary);

/**
 * @swagger
 * /me/library:
 *   post:
 *     summary: Ajoute un jeu à la librairie
 *     tags: [Library]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               gameId:
 *                 type: string
 *                 example: "034fe4ab-6765-4bf1-8b97-789bdf801d15"
 *               meta:
 *                 type: object
 *                 example: { "difficulty": "easy" }
 *     responses:
 *       201:
 *         description: Jeu ajouté à la librairie
 */
router.post("/", addGameToLibrary);

/**
 * @swagger
 * /me/library/{id}:
 *   delete:
 *     summary: Supprime un jeu de la librairie
 *     tags: [Library]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du jeu dans la librairie
 *     responses:
 *       200:
 *         description: Jeu supprimé avec succès
 */
router.delete("/:id", removeGameFromLibrary);

export default router;
