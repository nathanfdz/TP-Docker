import dotenv from "dotenv";
dotenv.config();


import mongoose from "mongoose";
import pkg from "pg";


const { Pool } = pkg;

// PostgreSQL
const pgPool = new Pool({
  host: process.env.PG_HOST,
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DB,
  port: process.env.PG_PORT || 5432,
});

// test PostgreSQL
async function testPostgres() {
  try {
    const client = await pgPool.connect();
    console.log("PostgreSQL connected");
    client.release();
  } catch (err) {
    console.error("PostgreSQL connection error:", err);
  }
}

// MongoDB
async function connectMongo() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

export { connectMongo, pgPool, testPostgres };