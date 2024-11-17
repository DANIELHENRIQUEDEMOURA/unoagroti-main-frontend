// index.js
import React, { useEffect, useState } from "react";
import * as S from "./styles";
import { Card, CardGroup, Placeholder } from "react-bootstrap";
import { useHistory, useRouteMatch, Switch, Route } from "react-router-dom";
import usePath from "../../hooks/usePath";
import ApiService from "../../../../service";

const MyCard = ({ nome, imagem }) => {
  let history = useHistory();
  const { path } = useRouteMatch();

  const handleCardClick = () => {
    const newPath = `parte-cultura-milho/${nome.replace(/ /g,"_")}`; // Gera a nova rota manualmente
    history.replace(newPath);
  };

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
          onClick={handleCardClick}
      >
        <Card.Img
            variant="top"
            src={imagem}
            style={{
              objectFit: "cover", // Mantém a proporção da imagem
              height: "150px", // Define uma altura fixa
              width: "100%", // Garante que preencha toda a largura do card
            }}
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

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [culturas, setCulturas] = useState([{}]);
  const { path } = useRouteMatch(); // Captura o caminho atual para as rotas aninhadas

  console.log('path')
  console.log(path)
  const skeleton = (count) => {
    const placeholders = [];

    for (let i = 0; i < 2; i++) {
      placeholders.push(
          <Card key={i} style={{ width: "18rem" }}>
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

  const handleGetCultures = async () => {
    try {
      setLoading(true);
      const cultures = await ApiService.get(`${process.env.REACT_APP_PLANTSHIELD_URL_REST}culturas/`);
      console.log('cultures')
      console.log(cultures)
      console.log(cultures.data);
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
                {culturas.map((objeto) => (
                    <MyCard key={objeto.id} nome={objeto.nome} imagem={objeto.imagem} />
                ))}
              </CardGroup>
            </S.listCultures>
        )}

        {/* Substitui <Outlet /> por Switch/Route para rotas aninhadas */}
        <Switch>
          <Route exact path={path}>
            {/* Componente ou conteúdo principal da rota */}
            <div>Conteúdo principal da rota Culturas</div>
          </Route>
          <Route path={`${path}/parte-cultura-milho`}>
            {/* Componente ou conteúdo para a sub-rota */}
            <div>Conteúdo da parte cultura milho</div>
          </Route>
        </Switch>

        {/* <Footer/> */}
      </S.Container>
  );
};
