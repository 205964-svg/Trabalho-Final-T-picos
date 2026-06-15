import { useEffect, useState } from "react";
import { Container, Card, Button, Form, Row, Col, Alert } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { PlusCircle, Trash, CheckCircle } from "react-bootstrap-icons";

import api from "../services/api";
import Menu from "../components/Menu";

function Projeto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [projeto, setProjeto] = useState(null);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [erro, setErro] = useState("");

  async function carregarProjeto() {
    try {
      const response = await api.get(`/projetos/${id}/tarefas`);
      setProjeto(response.data);
    } catch {
      setErro("Erro ao carregar tarefas do projeto");
    }
  }

  async function criarTarefa(event) {
    event.preventDefault();

    try {
      await api.post("/tarefas", {
        titulo,
        descricao,
        projetoId: Number(id)
      });

      setTitulo("");
      setDescricao("");
      carregarProjeto();
    } catch {
      setErro("Erro ao criar tarefa");
    }
  }

  async function concluirTarefa(tarefa) {
    try {
      await api.put(`/tarefas/${tarefa.id}`, {
        titulo: tarefa.titulo,
        descricao: tarefa.descricao,
        status: "CONCLUIDA"
      });

      carregarProjeto();
    } catch {
      setErro("Erro ao concluir tarefa");
    }
  }

  async function excluirTarefa(idTarefa) {
    try {
      await api.delete(`/tarefas/${idTarefa}`);
      carregarProjeto();
    } catch {
      setErro("Erro ao excluir tarefa");
    }
  }

  useEffect(() => {
    carregarProjeto();
  }, []);

  return (
    <>
      <Menu />

      <Container>
        <Button
          variant="secondary"
          className="mb-3"
          onClick={() => navigate("/dashboard")}
        >
          Voltar
        </Button>

        {erro && <Alert variant="danger">{erro}</Alert>}

        {!projeto ? (
          <Alert variant="info">Carregando projeto...</Alert>
        ) : (
          <>
            <h2>{projeto.nome}</h2>
            <p>{projeto.descricao}</p>

            <Card className="p-3 mb-4 shadow-sm">
              <h5>Nova Tarefa</h5>

              <Form onSubmit={criarTarefa}>
                <Row>
                  <Col md={5}>
                    <Form.Control
                      placeholder="Título da tarefa"
                      value={titulo}
                      onChange={(e) => setTitulo(e.target.value)}
                      required
                    />
                  </Col>

                  <Col md={5}>
                    <Form.Control
                      placeholder="Descrição"
                      value={descricao}
                      onChange={(e) => setDescricao(e.target.value)}
                    />
                  </Col>

                  <Col md={2}>
                    <Button type="submit" className="w-100">
                      <PlusCircle className="me-2" />
                      Criar
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Card>

            {projeto.tarefas.length === 0 && (
              <Alert variant="info">Nenhuma tarefa cadastrada ainda.</Alert>
            )}

            {projeto.tarefas.map((tarefa) => (
              <Card key={tarefa.id} className="p-3 mb-3 shadow-sm">
                <h5>{tarefa.titulo}</h5>
                <p>{tarefa.descricao}</p>
                <p>Status: {tarefa.status}</p>

                <div>
                  <Button
                    className="me-2"
                    variant="success"
                    onClick={() => concluirTarefa(tarefa)}
                  >
                    <CheckCircle className="me-2" />
                    Concluir
                  </Button>

                  <Button
                    variant="danger"
                    onClick={() => excluirTarefa(tarefa.id)}
                  >
                    <Trash className="me-2" />
                    Excluir
                  </Button>
                </div>
              </Card>
            ))}
          </>
        )}
      </Container>
    </>
  );
}

export default Projeto;