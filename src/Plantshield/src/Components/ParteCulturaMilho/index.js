import React, { useEffect, useState } from "react";
import * as S from "./styles";
import { Card, CardGroup, Placeholder } from "react-bootstrap";
import {useHistory} from "react-router-dom";
import ApiService from "../../../../service";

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

const ParteCulturaMilho = () => {
  let history = useHistory();

  const [loading, setLoading] = useState(false);

  const handleNavigate = (objeto) => {
    const newPath = `/plantshield/pragas-doencas/${objeto.nome.replace(/ /g,"_")}`; // Gera a nova rota manualmente
    history.replace(newPath, { state: objeto });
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
      const culturesData = await ApiService.get(`${process.env.REACT_APP_PLANTSHIELD_URL_REST}partecultura/`);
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
    /*partesPath.map((part) => {
      console.log(part);
      if (path.includes(`/${part}`)) {
        const newPath = path.replace(part, "");
        console.log(newPath, "NEW");
        console.log(path);
        generatePath(newPath);
      }
      return part;
    });*/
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
          <CardGroup style={{
            display: "flex", // Exibe os cards lado a lado
            flexWrap: "wrap", // Permite que os cards quebrem linha
            justifyContent: "center", // Centraliza os cards
            gap: "15px", // Espaçamento entre os cards
          }}>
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
