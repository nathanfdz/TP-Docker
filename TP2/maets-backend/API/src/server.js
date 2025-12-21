import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import app from "./app.js";
import { connectMongo, testPostgres } from "./config/db.js";


dotenv.config();

const PORT = process.env.PORT || 5000;

app.use(helmet()); // Sécurité HTTP headers
app.use(cors());   // Autorise toutes les origines (configurable pour prod)
app.use(express.json());

async function start() {
  await testPostgres();
  await connectMongo();

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

start();
