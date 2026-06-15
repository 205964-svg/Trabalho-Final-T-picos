describe("Sistema de Projetos - Fluxo Completo", () => {
  const email = "gabriel@email.com";
  const senha = "123456";

  const nomeProjeto = `Projeto Cypress ${Date.now()}`;
  const descricaoProjeto = "Projeto criado pelo Cypress";

  const tituloTarefa = `Tarefa Cypress ${Date.now()}`;
  const descricaoTarefa = "Tarefa criada pelo Cypress";

  beforeEach(() => {
    cy.clearLocalStorage();

    cy.visit("http://localhost:5173");

    cy.get('input[type="email"]').type(email);
    cy.get('input[type="password"]').type(senha);

    cy.contains("Entrar").click();

    cy.url().should("include", "/dashboard");
    cy.contains("Meus Projetos").should("be.visible");
  });

  it("Deve realizar login com sucesso", () => {
    cy.contains("Meus Projetos").should("be.visible");
    cy.contains("Novo Projeto").should("be.visible");
  });

  it("Deve criar um projeto", () => {
    cy.get('input[placeholder="Nome do projeto"]').type(nomeProjeto);
    cy.get('input[placeholder="Descrição"]').type(descricaoProjeto);

    cy.contains("Criar").click();

    cy.contains(nomeProjeto).should("be.visible");
    cy.contains(descricaoProjeto).should("be.visible");
  });

  it("Deve criar, concluir e excluir uma tarefa", () => {
    cy.get('input[placeholder="Nome do projeto"]').type(nomeProjeto);
    cy.get('input[placeholder="Descrição"]').type(descricaoProjeto);

    cy.contains("Criar").click();

    cy.contains(nomeProjeto).should("be.visible");

    cy.contains(nomeProjeto)
      .parents(".card")
      .within(() => {
        cy.contains("Ver tarefas").click();
      });

    cy.url().should("include", "/projetos/");

    cy.get('input[placeholder="Título da tarefa"]').type(tituloTarefa);
    cy.get('input[placeholder="Descrição"]').type(descricaoTarefa);

    cy.contains("Criar").click();

    cy.contains(tituloTarefa).should("be.visible");
    cy.contains(descricaoTarefa).should("be.visible");
    cy.contains("Status: PENDENTE").should("be.visible");

    cy.contains(tituloTarefa)
      .parents(".card")
      .within(() => {
        cy.contains("Concluir").click();
      });

    cy.contains("Status: CONCLUIDA").should("be.visible");

    cy.contains(tituloTarefa)
      .parents(".card")
      .within(() => {
        cy.contains("Excluir").click();
      });

    cy.contains(tituloTarefa).should("not.exist");
  });

  it("Deve excluir um projeto", () => {
    const projetoExcluir = `Projeto Excluir ${Date.now()}`;

    cy.get('input[placeholder="Nome do projeto"]').type(projetoExcluir);
    cy.get('input[placeholder="Descrição"]').type("Projeto para exclusão");

    cy.contains("Criar").click();

    cy.contains(projetoExcluir).should("be.visible");

    cy.contains(projetoExcluir)
      .parents(".card")
      .within(() => {
        cy.get("button").contains("Excluir").click();
      });

    cy.wait(1000);

    cy.contains(projetoExcluir).should("not.exist");
  });

  it("Deve fazer logout", () => {
    cy.contains("Sair").click();

    cy.url().should("eq", "http://localhost:5173/");
    cy.contains("Entrar").should("be.visible");
  });
});