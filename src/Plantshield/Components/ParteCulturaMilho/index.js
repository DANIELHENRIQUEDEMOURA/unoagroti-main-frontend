import React, { useEffect, useState } from "react";
import * as S from "./styles";
import Footer from "../Footer/index";
import { Card, CardGroup, Placeholder } from "react-bootstrap";
import { Outlet, useNavigate } from "react-router-dom";
import api from "../../services/axios";
import usePath from "../../hooks/usePath";

const MyCard = ({ nome, imagem, onClick }) => {
  return (
    <Card
      style={{
        margin: "10px",
        width: "250px",
        cursor: "pointer", // Adicione cursor pointer para indicar que é clicável
      }}
      onClick={onClick}
    >
      <Card.Img
        variant="top"
        src={imagem}
        style={{ objectFit: "cover", height: "130px" }}
      />
      <Card.Body style={{ border: "1px solid #f1f1f1" }}>
        <Card.Title>{nome}</Card.Title>
      </Card.Body>
    </Card>
  );
};

const ParteCulturaMilho = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { path, generatePath } = usePath();
  const partesPath = ["Colmo, Folha, Espiga, Raiz"];
  const handleNavigate = (objeto) => {
    navigate(`/pragas-doencas`, { state: objeto });
    generatePath(`${objeto.nome}`);
  };
  const skeleton = (count) => {
    const placeholders = [];

    for (let i = 0; i < 4; i++) {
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
  const [parteCultura, setParteCultura] = useState([{}]);

  const handleGetCultures = async () => {
    try {
      setLoading(true);
      const culturesData = await api.get("/partecultura");
      console.log(culturesData);
      setParteCultura(culturesData.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleGetCultures();
    partesPath.map((part) => {
      console.log("executei");
      if (path.includes(`/${part}`)) {
        const newPath = path.replace(part, "");
        console.log(newPath, "NEW");
        console.log(path);
        generatePath(newPath);
      }
      return part;
    });
  }, []);

  return (
    <S.Container>
      <S.titleContainer>
        <h1>Selecione a parte do milho</h1>
      </S.titleContainer>
      {loading ? (
        <S.listCultures>{skeleton()}</S.listCultures>
      ) : (
        <S.listCultures>
          <CardGroup>
            {parteCultura.map((objeto) => (
              <MyCard
                key={objeto.id}
                nome={objeto.nome}
                imagem={objeto.imagem}
                onClick={() => handleNavigate(objeto)}
              />
            ))}
          </CardGroup>
        </S.listCultures>
      )}
    </S.Container>
  );
};

export default ParteCulturaMilho;
