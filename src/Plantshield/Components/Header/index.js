import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink, useNavigate } from "react-router-dom";

import "./styles.css";
import useAuth from "../../hooks/useAuth";
const Header = () => {
  const { user, signout } = useAuth();
  console.log(user, "user");
  const navigate = useNavigate();

  const handleLoggout = () => {
    signout();
    navigate("/login");
  };
  return (
    <Navbar expand="lg" style={{ backgroundColor: "#5BC22A" }}>
      <Container fluid>
        <div className="ps2Logo">
          <img src="ps2Logo.svg" alt="" />
        </div>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: "100px" }}
            navbarScroll
          >
            <NavLink
              to="/home"
              activeClassName="active"
              className="custom-link"
            >
              Início
            </NavLink>
            {user.admin && (
              <NavLink
                to="/doencas-list"
                activeClassName="active"
                className="custom-link"
              >
                Doenças
              </NavLink>
            )}
            {user.admin && (
              <NavLink
                to="/pragas-list"
                activeClassName="active"
                className="custom-link"
              >
                Pragas
              </NavLink>
            )}
            {user.admin && (
              <NavLink
                to="/configuracoes"
                activeClassName="active"
                className="custom-link"
              >
                Configurações
              </NavLink>
            )}
          </Nav>
          <p className="user-name">Olá {user?.nome || "fulano"}</p>
          <Button variant="outline-danger" onClick={handleLoggout}>
            Sair
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
