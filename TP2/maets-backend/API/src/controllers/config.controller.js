// src/models/mongo/gameConfig.model.js
import mongoose from "mongoose";

const GameConfigSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // store UUID from Postgres
  gameId: { type: String, required: true }, // UUID from Postgres
  settings: { type: mongoose.Schema.Types.Mixed },
  versions: { type: [mongoose.Schema.Types.Mixed], default: [] }
}, { timestamps: true });

export default mongoose.model("GameConfig", GameConfigSchema);
