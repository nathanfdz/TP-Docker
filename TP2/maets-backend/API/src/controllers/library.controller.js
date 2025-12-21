import { pgPool } from "../config/db.js";
import { v4 as uuidv4 } from "uuid";

// Liste les jeux de la librairie de l'utilisateur
export async function listLibrary(req, res, next) {
  const userId = req.user.id;
  try {
    const client = await pgPool.connect();
    const query = `
      SELECT ug.id as user_game_id, g.id as game_id, g.title, g.slug, g.short_description, ug.added_at
      FROM user_games ug
      JOIN games g ON ug.game_id = g.id
      WHERE ug.user_id = $1
      ORDER BY ug.added_at DESC
    `;
    const { rows } = await client.query(query, [userId]);
    client.release();
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

// Ajoute un jeu à la librairie de l'utilisateur
export async function addGameToLibrary(req, res, next) {
  const userId = req.user.id;
  const { gameId, meta } = req.body; // meta est optionnel, JSON
  if (!gameId) return res.status(400).json({ error: "gameId required" });

  try {
    const client = await pgPool.connect();
    const insert = `
      INSERT INTO user_games (id, user_id, game_id, meta)
      VALUES ($1, $2, $3, $4)
      RETURNING id, user_id, game_id, meta, added_at
    `;
    const { rows } = await client.query(insert, [uuidv4(), userId, gameId, meta || null]);
    client.release();
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
}

// Supprime un jeu de la librairie
export async function removeGameFromLibrary(req, res, next) {
  const userId = req.user.id;
  const userGameId = req.params.id;

  try {
    const client = await pgPool.connect();
    const deleteQuery = `
      DELETE FROM user_games
      WHERE id = $1 AND user_id = $2
      RETURNING id
    `;
    const { rows } = await client.query(deleteQuery, [userGameId, userId]);
    client.release();
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json({ success: true, id: rows[0].id });
  } catch (err) {
    next(err);
  }
}