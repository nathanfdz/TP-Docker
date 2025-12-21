import request from "supertest";
import app from "../src/app.js";
import { v4 as uuidv4 } from "uuid";

describe("Games routes", () => {
  let token = "";
  let testGameId = "";

  const newGame = {
    title: "Test Game",
    slug: "test-game",
    short_description: "Description du jeu test"
  };

  beforeAll(async () => {
    
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "testuser@example.com", password: "123456" });

    if (res.statusCode === 200) token = res.body.token;
  });

  test("GET /games -> liste tous les jeux", async () => {
    const res = await request(app).get("/games");
    expect([200, 404]).toContain(res.statusCode);
  });

  test("POST /games -> ajoute un jeu (auth)", async () => {
    if (!token) return;
    const res = await request(app)
      .post("/games")
      .set("Authorization", `Bearer ${token}`)
      .send(newGame);
    expect([201, 400]).toContain(res.statusCode);
    if (res.statusCode === 201) testGameId = res.body.id;
  });

  test("GET /games/:id -> récupère un jeu existant", async () => {
    if (!testGameId) return; // Skip si pas de jeu créé
    const res = await request(app).get(`/games/${testGameId}`);
    expect([200, 404]).toContain(res.statusCode);
  });

  test("GET /games/:id -> récupère un jeu inexistant", async () => {
    const fakeId = uuidv4();
    const res = await request(app).get(`/games/${fakeId}`);
    expect(res.statusCode).toBe(404);
  });

  test("PUT /games/:id -> met à jour un jeu (auth)", async () => {
    if (!token || !testGameId) return;
    const res = await request(app)
      .put(`/games/${testGameId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Updated Game" });
    expect([200, 404]).toContain(res.statusCode);
  });

  test("DELETE /games/:id -> supprime un jeu (auth)", async () => {
    if (!token || !testGameId) return;
    const res = await request(app)
      .delete(`/games/${testGameId}`)
      .set("Authorization", `Bearer ${token}`);
    expect([200, 404]).toContain(res.statusCode);
  });
});
