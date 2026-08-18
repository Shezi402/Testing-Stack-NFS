const request = require("supertest");
const app = require("../app");

async function registerAndLogin() {
  const user = { name: "Applicant", email: `applicant${Date.now()}@example.com`, password: "Password123!" };
  await request(app).post("/api/auth/register").send(user);
  const loginRes = await request(app).post("/api/auth/login").send({ email: user.email, password: user.password });
  return loginRes.body.token;
}

describe("Applications API", () => {
  test("GET /api/applications - rejects request with no token (failure case)", async () => {
    const res = await request(app).get("/api/applications");
    expect(res.statusCode).toBe(401);
  });

  test("GET /api/applications - returns empty array for a new user (happy path)", async () => {
    const token = await registerAndLogin();
    const res = await request(app).get("/api/applications").set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });

  test("POST /api/applications - creates an application when authenticated (happy path)", async () => {
    const token = await registerAndLogin();
    const res = await request(app)
      .post("/api/applications")
      .set("Authorization", `Bearer ${token}`)
      .send({ company: "Acme Corp", role: "Frontend Developer", status: "Applied" });

    expect(res.statusCode).toBe(201);
    expect(res.body.company).toBe("Acme Corp");
    expect(res.body.status).toBe("Applied");
  });

  test("POST /api/applications - rejects missing company/role (failure case)", async () => {
    const token = await registerAndLogin();
    const res = await request(app)
      .post("/api/applications")
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "Applied" });

    expect(res.statusCode).toBe(400);
  });

  test("GET /api/applications/:id - returns 404 for a non-existent application (failure case)", async () => {
    const token = await registerAndLogin();
    const res = await request(app)
      .get("/api/applications/64f1a2b3c4d5e6f7a8b9c0d1")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(404);
  });

  test("PUT /api/applications/:id - updates status of an owned application (happy path)", async () => {
    const token = await registerAndLogin();
    const createRes = await request(app)
      .post("/api/applications")
      .set("Authorization", `Bearer ${token}`)
      .send({ company: "Beta Inc", role: "Backend Developer" });

    const res = await request(app)
      .put(`/api/applications/${createRes.body._id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ status: "Interview" });

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("Interview");
  });

  test("DELETE /api/applications/:id - deletes an owned application (happy path)", async () => {
    const token = await registerAndLogin();
    const createRes = await request(app)
      .post("/api/applications")
      .set("Authorization", `Bearer ${token}`)
      .send({ company: "Gamma LLC", role: "Fullstack Developer" });

    const res = await request(app)
      .delete(`/api/applications/${createRes.body._id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);

    const getRes = await request(app)
      .get(`/api/applications/${createRes.body._id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(getRes.statusCode).toBe(404);
  });

  test("GET /api/applications/:id - a user cannot access another user's application (failure case)", async () => {
    const tokenA = await registerAndLogin();
    const tokenB = await registerAndLogin();

    const createRes = await request(app)
      .post("/api/applications")
      .set("Authorization", `Bearer ${tokenA}`)
      .send({ company: "Private Co", role: "Engineer" });

    const res = await request(app)
      .get(`/api/applications/${createRes.body._id}`)
      .set("Authorization", `Bearer ${tokenB}`);

    expect(res.statusCode).toBe(404);
  });
});
