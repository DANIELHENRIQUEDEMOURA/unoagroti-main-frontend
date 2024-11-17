// index.js
import React, { useEffect, useState } from "react";
import * as S from "./styles";
import {
  Card,
  CardGroup,
  Placeholder,
} from "react-bootstrap";
import {useHistory, useLocation, useParams} from "react-router-dom";

import usePath from "../../hooks/usePath";

const MyCard = ({ nome, imagem, onClick }) => {
  return (
    <Card
        style={{
          margin: "10px",
          width: "200px", // Define uma largura consistente
          cursor: "pointer",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)", // Adiciona uma sombra suave
          borderRadius: "8px", // Bordas arredondadas
          overflow: "hidden", // Garante que nada "vaze" do card
        }}
      onClick={onClick}
    >
      <Card.Img
        variant="top"
        src={imagem}
        style={{
          objectFit: "cover", // Mantém a proporção da imagem
          height: "150px", // Define uma altura fixa
          width: "100%", // Garante que preencha toda a largura do card
        }} // Defina a altura desejada
      />
      <Card.Body style={{
        border: "1px solid #f1f1f1",
        fontSize: "12px",
        textAlign: "center", // Centraliza o texto
        padding: "10px", // Espaçamento interno
      }}>
        <Card.Title>{nome}</Card.Title>
      </Card.Body>
    </Card>
  );
};
const PragasDoencas = () => {
  const { nome } = useParams();
  let history = useHistory();

  const [loading, setLoading] = useState(false);
  const location = useLocation();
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
        history.replace(`/plantshield/pragas`, location.state);
      },
    },
    {
      nome: "Doenças",
      img: "https://owslqnvbsqlynydnpfer.supabase.co/storage/v1/object/public/tcc2/download%20(1).jpeg",
      onClick: (name) => {
        location.state.type = name.toLowerCase();
        history.replace(`/plantshield/doencas`, location.state);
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
          <CardGroup style={{
            display: "flex", // Exibe os cards lado a lado
            flexWrap: "wrap", // Permite que os cards quebrem linha
            justifyContent: "center", // Centraliza os cards
            gap: "15px", // Espaçamento entre os cards
          }}>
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
