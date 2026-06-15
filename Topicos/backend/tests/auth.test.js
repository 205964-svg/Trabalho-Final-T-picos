const request = require("supertest");
const app = require("../src/app");

const emailTeste = `teste${Date.now()}@email.com`;

describe("Auth", () => {

  it("API deve responder", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
  });

  it("Deve cadastrar um usuário", async () => {
    const response = await request(app)
      .post("/auth/signup")
      .send({
        nome: "Usuário Teste",
        email: emailTeste,
        senha: "123456"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.email).toBe(emailTeste);
  });

  it("Deve fazer login e retornar token", async () => {
    const response = await request(app)
      .post("/auth/login")
      .send({
        email: emailTeste,
        senha: "123456"
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.token).toBeDefined();
  });

});