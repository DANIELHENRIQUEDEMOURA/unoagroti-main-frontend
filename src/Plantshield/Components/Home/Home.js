// Home.js
import React, { useEffect, useState } from "react";
import * as S from "./styles";
import Footer from "../Footer/index";
import {
  Card,
  CardDeck,
  CardGroup,
  ListGroup,
  Placeholder,
} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Outlet } from "react-router-dom";
import api from "../../services/axios";
import { useNavigate } from "react-router-dom";
import usePath from "../../hooks/usePath";

const MyCard = ({ nome, imagem }) => {
  let navigate = useNavigate();
  const { path, generatePath } = usePath();
  const handleCardClick = () => {
    navigate(`/parte-cultura-milho`);
    generatePath(`${nome}`);
  };
  return (
    <Card
      style={{
        margin: "10px",
      }}
      onClick={handleCardClick}
    >
      <Card.Img
        variant="top"
        src={imagem}
        style={{ objectFit: "cover", height: "130px" }} // Defina a altura desejada
      />
      <Card.Body style={{ border: "1px solid #f1f1f1" }}>
        <Card.Title>{nome}</Card.Title>
      </Card.Body>
    </Card>
  );
};
const Home = () => {
  const [loading, setLoading] = useState(false);
  const skeleton = (count) => {
    const placeholders = [];

    for (let i = 0; i < 2; i++) {
      placeholders.push(
        <Card key={i} style={{ width: "18rem" }}>
          {/* <Card.Img variant="top" src="holder.js/100px180" /> */}
          <Card.Body>
            <Placeholder as={Card.Title} animation="glow">
              <Placeholder xs={6} />
            </Placeholder>
            <Placeholder as={Card.Text} animation="glow">
              <Placeholder xs={7} /> <Placeholder xs={4} />{" "}
              <Placeholder xs={4} /> <Placeholder xs={6} />{" "}
              <Placeholder xs={8} />
            </Placeholder>
            <Placeholder.Button variant="primary" xs={6} />
          </Card.Body>
        </Card>
      );
    }
    return placeholders;
  };
  const { path, generatePath } = usePath();
  console.log(path, "PATH");
  const [culturas, setCulturas] = useState([{}]);
  const handleGetCultures = async () => {
    try {
      setLoading(true);
      const cultures = await api.get("/culturas");
      console.log(cultures);
      setCulturas(cultures.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    handleGetCultures();
  }, []);
  return (
    <S.Container>
      <S.titleContainer>
        <h1>Culturas </h1>
      </S.titleContainer>
      {/* {path} */}
      <body>
        {loading ? (
          <S.listCultures>{skeleton()}</S.listCultures>
        ) : (
          <S.listCultures>
            <CardGroup style={{ maxWidth: "550px" }}>
              {culturas.map((objeto) => (
                <MyCard
                  key={objeto.id}
                  nome={objeto.nome}
                  imagem={objeto.imagem}
                />
              ))}
            </CardGroup>
          </S.listCultures>
        )}

        <Outlet />
      </body>

      {/* <Footer/> */}
    </S.Container>
  );
};

export default Home;
