const request = require("supertest");
const app = require("../src/app");

let token = "";
let projetoId = "";
const emailTeste = `projeto${Date.now()}@email.com`;

beforeAll(async () => {
  await request(app)
    .post("/auth/signup")
    .send({
      nome: "Usuário Projeto",
      email: emailTeste,
      senha: "123456"
    });

  const login = await request(app)
    .post("/auth/login")
    .send({
      email: emailTeste,
      senha: "123456"
    });

  token = login.body.token;
});

describe("Projetos", () => {

  it("Deve criar um projeto", async () => {
    const response = await request(app)
      .post("/projetos")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Projeto Teste",
        descricao: "Descrição do projeto teste"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.nome).toBe("Projeto Teste");

    projetoId = response.body.id;
  });

  it("Deve listar projetos", async () => {
    const response = await request(app)
      .get("/projetos")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("Deve buscar um projeto pelo ID", async () => {
    const response = await request(app)
      .get(`/projetos/${projetoId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.id).toBe(projetoId);
  });

});