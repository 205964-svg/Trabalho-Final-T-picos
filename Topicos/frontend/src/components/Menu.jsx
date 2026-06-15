import { Navbar, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { BoxArrowRight } from "react-bootstrap-icons";

function Menu() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <Navbar bg="dark" variant="dark" className="mb-4">
      <Container>
        <Navbar.Brand>Sistema de Projetos</Navbar.Brand>

        <Button variant="outline-light" onClick={logout}>
          <BoxArrowRight className="me-2" />
          Sair
        </Button>
      </Container>
    </Navbar>
  );
}

export default Menu;