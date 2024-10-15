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
import { useLocation, useNavigate, useParams } from "react-router-dom";

import api from "../../services/axios";
import usePath from "../../hooks/usePath";

const MyCard = ({ nome, imagem, onClick }) => {
  return (
    <Card
      style={{
        margin: "10px",
        width: "250px",
      }}
      onClick={onClick}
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
const PragasDoencas = () => {
  const { nome } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  console.log(location, "DATAAAAA");
  const { path, generatePath } = usePath();
  const pathPartes = ["doencas", "pragas"];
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
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);
  const pragasDoencas = [
    {
      nome: "Pragas",
      img: "https://owslqnvbsqlynydnpfer.supabase.co/storage/v1/object/public/tcc2/images.jpeg",
      onClick: (name) => {
        location.state.type = name.toLowerCase();
        generatePath("/pragas");
        navigate(`/pragas`, { state: location.state });
      },
    },
    {
      nome: "Doenças",
      img: "https://owslqnvbsqlynydnpfer.supabase.co/storage/v1/object/public/tcc2/download%20(1).jpeg",
      onClick: (name) => {
        location.state.type = name.toLowerCase();
        generatePath("/doencas");
        navigate(`/doencas`, { state: location.state });
      },
    },
  ];
  return (
    <S.Container>
      <S.titleContainer>
        <h1>Qual o problema ?</h1>
      </S.titleContainer>
      {loading ? (
        <S.listCultures>{skeleton()}</S.listCultures>
      ) : (
        <S.listCultures>
          <CardGroup>
            {pragasDoencas.map((objeto) => (
              <MyCard
                key={objeto.id}
                nome={objeto.nome}
                imagem={objeto.img}
                onClick={() => objeto.onClick(objeto.nome)}
              />
            ))}
          </CardGroup>
        </S.listCultures>
      )}
    </S.Container>
  );
};

export default PragasDoencas;
