import React, { useEffect, useState } from "react";
import "./styles.css";
import * as S from "./styled";
import { useLocation, useParams } from "react-router-dom";
import ApiService from "../../../../service";
import { Card, Placeholder } from "react-bootstrap";
import jsPDF from "jspdf";

const ProductTabs = ({ products, onFilter }) => {
  const [activeTab, setActiveTab] = useState("quimicos");
  const [productsBd, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const { nome } = useParams();

  const MyCard = ({ nome, imagem, onClick, infos }) => {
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
              src={
                imagem !== ""
                    ? imagem
                    : "https://owslqnvbsqlynydnpfer.supabase.co/storage/v1/object/public/tcc2/360_F_473254957_bxG9yf4ly7OBO5I0O5KABlN930GwaMQz.jpg"
              }
              style={{
                objectFit: "cover", // Mantém a proporção da imagem
                height: "150px", // Define uma altura fixa
                width: "100%", // Garante que preencha toda a largura do card
              }}
          />
          <Card.Body
              style={{
                border: "1px solid #f1f1f1",
                fontSize: "12px",
                textAlign: "center", // Centraliza o texto
                padding: "10px", // Espaçamento interno
              }}
          >
            <Card.Title>{nome || infos.marcacomercial}</Card.Title>
          </Card.Body>
          <Card.Footer
              style={{
                border: "1px solid #f1f1f1",
                fontSize: "12px",
                backgroundColor: "#f9f9f9", // Fundo levemente cinza
                textAlign: "center", // Centraliza o botão
                padding: "10px",
              }}
          >
            <Card.Title
                style={{
                  color: "#0099ff",
                  cursor: "pointer",
                  fontSize: "14px", // Tamanho de fonte ajustado
                }}
                onClick={() => generatePdf(infos)}
            >
              Baixar Bula
            </Card.Title>
          </Card.Footer>
        </Card>
    );
  };

  const skeleton = (count) => {
    const placeholders = [];

    for (let i = 0; i < 100; i++) {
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
  const route = useLocation();
  const handleGetProductsByCategory = async (category) => {
    const typesCategory = {
      quimicos: "quimico",
      biologicos: "biologico",
      agrobiologicos: "agrobiologico",
    };
    try {
      // idPragaOrDoenca
      setLoading(true);
      const res = await ApiService.post({
        type: typesCategory[category],
        nameOfProblem: route.state.state.nameOfProblem,
        idPragaOrDoenca: route.state.state.idPragaOrDoenca,
      }, `${process.env.REACT_APP_PLANTSHIELD_URL_REST}produtos/`);

      setProducts(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    handleGetProductsByCategory("quimicos");
  }, []);
  const handleTabClick = (category) => {
    handleGetProductsByCategory(category);
    setActiveTab(category);
  };
  const generatePdf = (info) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // Define o conteúdo do título
    const title = "Informações do Produto";

    // Calcula a largura do título
    const titleWidth = doc.getTextDimensions(title).w;

    // Centraliza o título na página
    const titleX = (pageWidth - titleWidth) / 2;

    // Define o tamanho da fonte do título
    doc.setFontSize(16);

    // Adiciona o título ao PDF
    doc.text(titleX, 10, title);
    // Define o conteúdo do PDF
    doc.text(`ID: ${info.id}`, 10, 20);
    doc.text(`Tipo: ${info.tipo}`, 10, 30);
    doc.text(`Dose: ${info.dose}`, 10, 40);
    doc.text(`Ingrediente Ativo: ${info.ingredienteativo}`, 10, 50);
    // classificaoambiental
    doc.text(`Classificação Ambiental: ${info.classificaoambiental}`, 10, 60);
    doc.text(`Marca Comercial: ${info.marcacomercial}`, 10, 70);

    // Adicione mais campos conforme necessário

    // Salva o PDF com um nome específico
    doc.save("Bula.pdf");
  };
  return (
    <>
      <S.titleContainer>{nome}</S.titleContainer>
      <div className="tab-container">
        <div className="tab-items">
          <div
            className={`item ${activeTab === "quimicos" ? "active-tab" : ""}`}
            onClick={() => handleTabClick("quimicos")}
            style={{
              backgroundColor:
                activeTab === "quimicos" ? "orange" : "transparent",
              color: activeTab === "quimicos" ? "white" : "black",
            }}
          >
            Manejo Convencional
          </div>
          <div
            className={`item ${activeTab === "biologicos" ? "active-tab" : ""}`}
            onClick={() => handleTabClick("biologicos")}
            style={{
              backgroundColor:
                activeTab === "biologicos" ? "green" : "transparent",
              color: activeTab === "biologicos" ? "white" : "black",
            }}
          >
            Manejo Biológico
          </div>
          <div
            className={`item ${
              activeTab === "agrobiologicos" ? "active-tab" : ""
            }`}
            onClick={() => handleTabClick("agrobiologicos")}
            style={{
              backgroundColor:
                activeTab === "agrobiologicos" ? "green" : "transparent",
              color: activeTab === "agrobiologicos" ? "white" : "black",
            }}
          >
            Manejo Bioagrícola
          </div>
        </div>
        {loading ? (
          <S.listCultures>{skeleton()}</S.listCultures>
        ) : (
            <S.listCultures>
              <div
                  style={{
                    display: "flex", // Exibe os cards lado a lado
                    flexWrap: "wrap", // Permite que os cards quebrem linha
                    justifyContent: "center", // Centraliza os cards
                    gap: "15px", // Espaçamento entre os cards
                  }}
              >
                {productsBd.map((objeto) => (
                    <MyCard
                        key={objeto.id}
                        nome={objeto.ingredienteativo}
                        imagem={objeto.imagem}
                        infos={objeto}
                    />
                ))}
              </div>
            </S.listCultures>
        )}
        {!productsBd.length > 0 && (
          <S.noProds>Não há produtos recomendados ainda :(</S.noProds>
        )}
      </div>
    </>
  );
};

export default ProductTabs;
