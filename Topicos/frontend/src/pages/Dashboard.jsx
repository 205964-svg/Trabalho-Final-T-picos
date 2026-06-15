import { useEffect, useState } from "react";
import { Container, Card, Button, Form, Row, Col, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { PlusCircle } from "react-bootstrap-icons";
import { Trash } from "react-bootstrap-icons";

import api from "../services/api";
import Menu from "../components/Menu";

function Dashboard() {
  const navigate = useNavigate();

  const [projetos, setProjetos] = useState([]);
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [erro, setErro] = useState("");

  async function carregarProjetos() {
    try {
      const response = await api.get("/projetos");
      setProjetos(response.data);
    } catch {
      setErro("Erro ao carregar projetos");
    }
  }

  async function criarProjeto(event) {
    event.preventDefault();

    try {
      await api.post("/projetos", {
        nome,
        descricao
      });

      setNome("");
      setDescricao("");
      setErro("");

      carregarProjetos();
    } catch {
      setErro("Erro ao criar projeto");
    }
  }

  async function excluirProjeto(id) {
    try {
      await api.delete(`/projetos/${id}`);
      carregarProjetos();
    } catch {
      setErro("Erro ao excluir projeto");
    }
  }

  useEffect(() => {
    carregarProjetos();
  }, []);

  return (
    <>
      <Menu />

      <Container>
        <h2 className="mb-4">Meus Projetos</h2>

        {erro && <Alert variant="danger">{erro}</Alert>}

        <Card className="p-3 mb-4 shadow-sm">
          <h5>Novo Projeto</h5>

          <Form onSubmit={criarProjeto}>
            <Row>
              <Col md={5}>
                <Form.Control
                  placeholder="Nome do projeto"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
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

        {projetos.length === 0 && (
          <Alert variant="info">
            Nenhum projeto cadastrado ainda.
          </Alert>
        )}

        {projetos.map((projeto) => (
          <Card key={projeto.id} className="p-3 mb-3 shadow-sm">
            <h5>{projeto.nome}</h5>
            <p>{projeto.descricao}</p>

            <div>
              <Button
                className="me-2"
                onClick={() => navigate(`/projetos/${projeto.id}`)}
              >
                Ver tarefas
              </Button>

              <Button
                variant="danger"
                onClick={() => excluirProjeto(projeto.id)}
              >
                <Trash className="me-2" />
                Excluir
              </Button>
            </div>
          </Card>
        ))}
      </Container>
    </>
  );
}

export default Dashboard;