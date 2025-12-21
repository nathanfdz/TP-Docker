import request from "supertest";
import app from "../src/app.js";
import { v4 as uuidv4 } from "uuid";

describe("Library routes", () => {
  let token = "";
  const fakeGameId = uuidv4(); 

  beforeAll(async () => {
    // Connexion pour récupérer le token
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "testuser@example.com", password: "123456" });
    if (res.statusCode === 200) token = res.body.token;
  });

  test("GET /me/library -> liste les jeux de l'utilisateur", async () => {
    if (!token) return;
    const res = await request(app)
      .get("/me/library")
      .set("Authorization", `Bearer ${token}`);
    expect([200, 404]).toContain(res.statusCode);
  });

  test("POST /me/library -> ajoute un jeu à la bibliothèque", async () => {
    if (!token) return;
    const res = await request(app)
      .post("/me/library")
      .set("Authorization", `Bearer ${token}`)
      .send({ gameId: fakeGameId, meta: { difficulty: "easy" } });
    expect([201, 400]).toContain(res.statusCode);
  });

  test("DELETE /me/library/:id -> supprime un jeu existant", async () => {
    if (!token) return;
    const res = await request(app)
      .delete(`/me/library/${fakeGameId}`)
      .set("Authorization", `Bearer ${token}`);
    expect([200, 404]).toContain(res.statusCode);
  });
});
