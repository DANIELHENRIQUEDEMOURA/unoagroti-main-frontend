import Button from "react-bootstrap/Button";
import {useHistory, useLocation} from "react-router-dom";
import * as S from "./styles";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";
import { useEffect, useRef, useState } from "react";
import { Card, Placeholder } from "react-bootstrap";
import { Edit as EditIcon } from "@mui/icons-material";
import ApiService from "../../../../service";

const { createClient } = require("@supabase/supabase-js");
const supabase = createClient(
  "https://owslqnvbsqlynydnpfer.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im93c2xxbnZic3FseW55ZG5wZmVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2ODk4MTI0NDcsImV4cCI6MjAwNTM4ODQ0N30.C_wN3-XyL7hNkPl1s8H0ioTi8XRy4kkIIdScNovhTss"
);
const MyCard = ({
  nome,
  imagem,
  onClick,
  openModal,
  closeModal,
  setSelectedPraga,
  obj,
  isEnabledEdit,
}) => {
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
      {isEnabledEdit && (
        <Card.Header
          style={{
            display: "flex",
            justifyContent: "end",
          }}
          data-toggle="tooltip"
          data-placement="top"
          title="Clique para editar a praga."
          onClick={() => {
            setSelectedPraga(obj);
            openModal();
          }}
        >
          <EditIcon />
        </Card.Header>
      )}

      <Card.Img
        variant="top"
        style={{
          objectFit: "cover", // Mantém a proporção da imagem
          height: "150px", // Define uma altura fixa
          width: "100%", // Garante que preencha toda a largura do card
        }}
        src={
          imagem !== "null"
            ? imagem
            : "https://owslqnvbsqlynydnpfer.supabase.co/storage/v1/object/public/tcc2/360_F_473254957_bxG9yf4ly7OBO5I0O5KABlN930GwaMQz.jpg"
        }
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
const Pragas = () => {
  const [pragasData, setPragasData] = useState([{}]);
  let history = useHistory();

  const fileInputRef = useRef();

  const [selectedPraga, setSelectedPraga] = useState({}); // Estado para rastrear a doença selecionada
  const [modalOpen, setOpenModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const skeleton = (count) => {
    const placeholders = [];

    for (let i = 0; i < 40; i++) {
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
  const handleSubmit = async () => {
    const selectedFile = fileInputRef.current.files[0];
    selectedPraga.imagem = selectedFile;

    try {
      /*const { data, error } = await supabase.storage
        .from("tcc2")
        .upload(selectedFile.name, selectedFile, {
          cacheControl: "3600",
          upsert: false,
        });
      let pathimg =
        "https://owslqnvbsqlynydnpfer.supabase.co/storage/v1/object/public/tcc2/";
      pathimg = pathimg + data.path;
      selectedPraga.imagem = pathimg;
      const update = await ApiService.post(
          selectedPraga,
          `${process.env.REACT_APP_PLANTSHIELD_URL_REST}pragas/edit`
      );*/
      //todo: precisa ver como vamos fazer para upload
      toast.success("Doença editada com sucesso!", {
        position: toast.POSITION.TOP_RIGHT,
      });
    } catch (error) {
      toast.error("Erro ao editar doença!", {
        position: toast.POSITION.TOP_RIGHT,
      });
    }
  };
  const route = useLocation();
  const isEnabledEdit = route.pathname.includes('pragas-list');

  const handlePragas = async () => {
    try {
      setLoading(true);
      const res = await ApiService.post({
        id_parte_cultura: route?.state.state?.id,
      }, `${process.env.REACT_APP_PLANTSHIELD_URL_REST}pragas`);
      setPragasData(res.data.reverse());
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const handleInputChange = (field, value) => {
    // Copia a doença selecionada para evitar a mutação direta do estado
    const updatedPraga = { ...selectedPraga };

    // Atualiza o campo específico com o valor fornecido
    updatedPraga[field] = value;

    // Atualiza o estado da doença selecionada
    setSelectedPraga(updatedPraga);
  };
  const handleNavigate = (obj) => {
    console.log(obj.nome, "NOME");
    if (route.pathname.includes('pragas')) {
      history.replace(`/plantshield/recomendacao/${obj.nome}`, {
        state: {
          nameOfProblem: "id_praga",
          idPragaOrDoenca: obj.id,
        },
      });
    }
  };
  const handleOpenModal = () => {
    setOpenModal(true);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  useEffect(() => {
    handlePragas();
  }, []);

  return (
    <S.Container>
      <S.titleContainer>
        <h1>Pragas</h1>
      </S.titleContainer>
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
              {pragasData.map((objeto) => (
                  <MyCard
                      key={objeto.id}
                      nome={objeto.nome}
                      imagem={objeto.imagem}
                      obj={objeto}
                      onClick={() => handleNavigate(objeto)}
                      setSelectedPraga={setSelectedPraga}
                      openModal={handleOpenModal}
                      closeModal={handleCloseModal}
                      isEnabledEdit={isEnabledEdit}
                  />
              ))}
            </div>
          </S.listCultures>
        )}
      <Modal
          show={modalOpen}
          size="lg"
          aria-labelledby="contained-modal-title-vcenter"
          centered
      >
        <Modal.Header closeButton>
          <Modal.Title
              id="contained-modal-title-vcenter"
              className="text-center"
          >
            Editar Praga.
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Nome</Form.Label>
              <Form.Control
                type="email"
                placeholder="name@example.com"
                value={selectedPraga?.nome}
                onChange={(e) => handleInputChange("nome", e.target.value)}
                autoFocus
              />
              <Form.Label>Classe</Form.Label>

              <Form.Control
                type="text"
                value={selectedPraga?.classe}
                onChange={(e) => handleInputChange("classe", e.target.value)}
                autoFocus
              />

              <Form.Label>Imagem</Form.Label>

              <Form.Control type="file" ref={fileInputRef} autoFocus />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => handleCloseModal()}>Close</Button>
          <Button onClick={{/*() => handleSubmit()*/}} variant="success">
            Salvar
          </Button>
        </Modal.Footer>
      </Modal>
    </S.Container>
  );
};

export default Pragas;
