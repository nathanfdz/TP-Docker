// src/config/swagger.js
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Maets API",
      version: "1.0.0",
      description:
        "Documentation interactive de l’API Maets — Gestion des utilisateurs, jeux, librairie et configurations (PostgreSQL + MongoDB).",
      contact: {
        name: "Équipe Maets",
        email: "support@maets.dev",
      },
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Serveur local (HTTP)",
      },
      {
        url: "https://localhost:3443",
        description: "Serveur local sécurisé (HTTPS, POC)",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  //  Indique à Swagger où chercher les routes documentées
  apis: ["./src/routes/*.js"],
};

export const swaggerSpec = swaggerJSDoc(options);

/**
 * @function setupSwagger
 * Monte Swagger UI sur l’application Express
 */
export function setupSwagger(app) {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("Swagger docs disponibles sur → http://localhost:5000/api/docs");
}
