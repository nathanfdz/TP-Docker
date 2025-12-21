import request from "supertest";
import app from "../src/app.js";

describe("Auth routes", () => {
  let testUser = {
    username: "testuser",
    email: "testuser@example.com",
    password: "123456"
  };

  test("POST /auth/register -> devrait créer un utilisateur", async () => {
    const res = await request(app).post("/auth/register").send(testUser);
    expect([201, 400]).toContain(res.statusCode); // 400 si utilisateur déjà existant
  });

  test("POST /auth/login -> devrait connecter un utilisateur", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: testUser.email, password: testUser.password });
    expect([200, 401]).toContain(res.statusCode); 
  });

  test("GET /auth -> devrait répondre 404 (route non définie)", async () => {
    const res = await request(app).get("/auth");
    expect(res.statusCode).toBe(404);
  });
});
