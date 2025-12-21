import { pgPool } from "../config/db.js";

export async function listGames(req, res, next) {
  try {
    const client = await pgPool.connect();
    const { rows } = await client.query("SELECT id, slug, title, short_description FROM games ORDER BY created_at DESC");
    client.release();
    res.json(rows);
  } catch (err) { next(err); }
}

export async function createGame(req, res, next) {
  const { title, slug, short_description } = req.body;
  try {
    const client = await pgPool.connect();
    const { rows } = await client.query(
      "INSERT INTO games (slug, title, short_description) VALUES ($1,$2,$3) RETURNING id, slug, title",
      [slug, title, short_description]
    );
    client.release();
    res.status(201).json(rows[0]);
  } catch (err) { next(err); }
}

export async function getGame(req, res, next) {
  const id = req.params.id;
  try {
    const client = await pgPool.connect();
    const { rows } = await client.query("SELECT id, slug, title, short_description FROM games WHERE id = $1", [id]);
    client.release();
    if (!rows.length) return res.status(404).json({ error: "not found" });
    res.json(rows[0]);
  } catch (err) { next(err); }
}

export async function updateGame(req, res, next) {
  const id = req.params.id;
  const { title, slug, short_description } = req.body;

  try {
    const client = await pgPool.connect();
    const { rows } = await client.query(
      `UPDATE games
        SET title = COALESCE($1, title),
            slug = COALESCE($2, slug),
            short_description = COALESCE($3, short_description),
            updated_at = NOW()
        WHERE id = $4
        RETURNING id, slug, title, short_description`,
      [title, slug, short_description, id]
    );
    client.release();

    if (!rows.length)
      return res.status(404).json({ error: "Jeu non trouvé ou inchangé" });

    res.json({ message: "Jeu mis à jour avec succès", game: rows[0] });
  } catch (err) {
    next(err);
  }
}

export async function deleteGame(req, res, next) {
  const id = req.params.id;

  try {
    const client = await pgPool.connect();
    const { rowCount } = await client.query("DELETE FROM games WHERE id = $1", [
      id,
    ]);
    client.release();

    if (rowCount === 0)
      return res.status(404).json({ error: "Jeu non trouvé" });

    res.json({ message: "Jeu supprimé avec succès" });
  } catch (err) {
    next(err);
  }
}