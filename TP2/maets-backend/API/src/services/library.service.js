import { Library } from "../models/sql/library.model.js";
import { Game } from "../models/sql/game.model.js";

export const listUserLibrary = async (userId) => {
  return await Library.findAll({ where: { userId }, include: Game });
};

export const addGameToLibrary = async (userId, gameId, meta = {}) => {
  const exists = await Library.findOne({ where: { userId, gameId } });
  if (exists) throw new Error("Jeu déjà dans la bibliothèque");

  return await Library.create({ userId, gameId, meta });
};

export const removeGameFromLibrary = async (userId, gameId) => {
  const entry = await Library.findOne({ where: { userId, gameId } });
  if (!entry) throw new Error("Jeu non trouvé dans la bibliothèque");
  await entry.destroy();
  return entry;
};
