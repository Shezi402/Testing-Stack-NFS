const request = require("supertest");
const app = require("../app");

describe("Auth API", () => {
  const testUser = { name: "Test User", email: "testuser@example.com", password: "Password123!" };

  test("POST /api/auth/register - creates a new user (happy path)", async () => {
    const res = await request(app).post("/api/auth/register").send(testUser);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("token");
    expect(res.body.user).toMatchObject({ name: testUser.name, email: testUser.email });
    expect(res.body.user).not.toHaveProperty("password");
  });

  test("POST /api/auth/register - rejects duplicate email (failure case)", async () => {
    await request(app).post("/api/auth/register").send(testUser);
    const res = await request(app).post("/api/auth/register").send(testUser);

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/already registered/i);
  });

  test("POST /api/auth/register - rejects missing required fields (failure case)", async () => {
    const res = await request(app).post("/api/auth/register").send({ email: "nofields@example.com" });

    expect(res.statusCode).toBe(400);
  });

  test("POST /api/auth/login - logs in with correct credentials (happy path)", async () => {
    await request(app).post("/api/auth/register").send(testUser);

    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: testUser.email, password: testUser.password });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  test("POST /api/auth/login - rejects wrong password (failure case)", async () => {
    await request(app).post("/api/auth/register").send(testUser);

    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: testUser.email, password: "WrongPassword" });

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toMatch(/invalid email or password/i);
  });

  test("POST /api/auth/login - rejects unknown email (failure case)", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "nobody@example.com", password: "Password123!" });

    expect(res.statusCode).toBe(401);
  });
});
