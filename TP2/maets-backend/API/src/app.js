import cors from "cors";
import express from "express";
import helmet from "helmet";

import authRoutes from "./routes/auth.routes.js";
import { default as gameConfigRoutes, default as gamesRoutes } from "./routes/games.routes.js";
import libraryRoutes from "./routes/library.routes.js";
import { setupSwagger } from "./config/swagger.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());


let counter = 0;

app.use((req, res, next) => {
  const start = Date.now();
  const id = ++counter;

  console.log(
    `[${new Date().toISOString()}] ➡️  Request #${id} ${req.method} ${req.originalUrl}`
  );

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ✅ Request #${id} done in ${duration}ms | total=${counter}`
    );
  });

  next();
});


// API routes
app.use("/auth", authRoutes);
app.use("/games", gamesRoutes);
app.use("/me/library", libraryRoutes);
app.use("/configs", gameConfigRoutes);

setupSwagger(app);

// simple error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Internal error" });
});

export default app;
