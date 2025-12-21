import { Game } from "../models/sql/game.model.js";

export const listGames = async () => {
  return await Game.findAll();
};

export const getGameById = async (id) => {
  const game = await Game.findByPk(id);
  if (!game) throw new Error("Jeu non trouvé");
  return game;
};

export const createGame = async (data) => {
  const newGame = await Game.create(data);
  return newGame;
};

export const updateGame = async (id, data) => {
  const game = await Game.findByPk(id);
  if (!game) throw new Error("Jeu non trouvé");
  return await game.update(data);
};

export const deleteGame = async (id) => {
  const game = await Game.findByPk(id);
  if (!game) throw new Error("Jeu non trouvé");
  await game.destroy();
  return game;
};
