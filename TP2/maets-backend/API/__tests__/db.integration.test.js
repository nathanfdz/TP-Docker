import { Client } from "pg";

describe("Integration test - PostgreSQL connection", () => {
  let client;

  beforeAll(async () => {
    client = new Client({
      host: process.env.PG_HOST,
      user: process.env.PG_USER,
      password: process.env.PG_PASSWORD,
      database: process.env.PG_DB,
      port: process.env.PG_PORT,
    });

    await client.connect();
  });

  afterAll(async () => {
    await client.end();
  });

  test("should execute a simple SQL query", async () => {
    const res = await client.query("SELECT 1 as result;");
    expect(res.rows[0].result).toBe(1);
  });
});
