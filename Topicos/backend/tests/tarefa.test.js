const request = require("supertest");
const app = require("../src/app");

let token = "";
let projetoId = "";
let tarefaId = "";
const emailTeste = `tarefa${Date.now()}@email.com`;

beforeAll(async () => {
  await request(app)
    .post("/auth/signup")
    .send({
      nome: "Usuário Tarefa",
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

  const projeto = await request(app)
    .post("/projetos")
    .set("Authorization", `Bearer ${token}`)
    .send({
      nome: "Projeto para Tarefas",
      descricao: "Projeto usado nos testes de tarefa"
    });

  projetoId = projeto.body.id;
});

describe("Tarefas", () => {

  it("Deve criar uma tarefa", async () => {
    const response = await request(app)
      .post("/tarefas")
      .set("Authorization", `Bearer ${token}`)
      .send({
        titulo: "Tarefa Teste",
        descricao: "Descrição da tarefa teste",
        projetoId: projetoId
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.titulo).toBe("Tarefa Teste");

    tarefaId = response.body.id;
  });

  it("Deve listar tarefas", async () => {
    const response = await request(app)
      .get("/tarefas")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it("Deve buscar uma tarefa pelo ID", async () => {
    const response = await request(app)
      .get(`/tarefas/${tarefaId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.id).toBe(tarefaId);
  });

});