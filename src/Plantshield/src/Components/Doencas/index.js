import Button from "react-bootstrap/Button";
import { Edit as EditIcon } from "@mui/icons-material";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";

import {useHistory, useLocation} from "react-router-dom";
import * as S from "./styles";
import { useEffect, useRef, useState } from "react";
import { Card, CardGroup, Placeholder } from "react-bootstrap";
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
  setSelectedDoenca,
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
          style={{ display: "flex", justifyContent: "end" }}
          data-toggle="tooltip"
          data-placement="top"
          title="Clique para editar a doença."
          onClick={() => {
            setSelectedDoenca(obj);
            openModal();
          }}
        >
          <EditIcon />
        </Card.Header>
      )}

      <Card.Img
          style={{
            objectFit: "cover", // Mantém a proporção da imagem
            height: "150px", // Define uma altura fixa
            width: "100%", // Garante que preencha toda a largura do card
          }}
        variant="top"
        src={
          imagem !== ""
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
const Doencas = () => {
  const [doencas, setDoencas] = useState([{}]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setOpenModal] = useState(false);
  const route = useLocation();
  let history = useHistory();
  const fileInputRef = useRef();
  const isEnabledEdit = route.pathname.includes('doencas-list');
  const [selectedDoenca, setSelectedDoenca] = useState({}); // Estado para rastrear a doença selecionada
  const handleDoencas = async () => {
    try {
      setLoading(true);
      const res = await ApiService.post({
        id_parte_cultura: route?.state.state?.id,
      }, `${process.env.REACT_APP_PLANTSHIELD_URL_REST}doencas`);

      setDoencas(res.data.reverse());
      console.log(res);
      if (res) {
        console.log(res, "RESSSS");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const handleOpenModal = () => {
    setOpenModal(true);
  };
  const handleCloseModal = () => {
    setOpenModal(false);
  };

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
  useEffect(() => {
    handleDoencas();
  }, []);
  const handleNavigate = (obj) => {
    if (route.pathname.includes("doencas")) {
      history.replace(`/plantshield/recomendacao/${obj.nome}`, {
        state: {
          nameOfProblem: "id_doenca",
          idPragaOrDoenca: obj.id,
        },
      });
    }
  };

  const handleInputChange = (field, value) => {
    // Copia a doença selecionada para evitar a mutação direta do estado
    const updatedDoenca = { ...selectedDoenca };

    // Atualiza o campo específico com o valor fornecido
    updatedDoenca[field] = value;

    // Atualiza o estado da doença selecionada
    setSelectedDoenca(updatedDoenca);
  };

  const handleSubmit = async () => {
    const selectedFile = fileInputRef.current.files[0];
    selectedDoenca.imagem = selectedFile;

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
      selectedDoenca.imagem = pathimg;
      const update = await api.post("/doencas/edit", selectedDoenca);
      toast.success("Doença editada com sucesso!", {
        position: toast.POSITION.TOP_RIGHT,
      });*/
    } catch (error) {
      toast.error("Erro ao editar doença!", {
        position: toast.POSITION.TOP_RIGHT,
      });
    }
  };

  return (
    <S.Container>
      <S.titleContainer>
        <h1>Doenças</h1>
      </S.titleContainer>
      {loading ? (
        <S.listCultures>{skeleton()}</S.listCultures>
      ) : (
        <S.listCultures>

          {doencas.map((objeto) => (
            <>
              <MyCard
                key={objeto.id}
                nome={objeto.nome}
                imagem={objeto.imagem}
                obj={objeto}
                onClick={() => handleNavigate(objeto)}
                setSelectedDoenca={setSelectedDoenca}
                openModal={handleOpenModal}
                closeModal={handleCloseModal}
                isEnabledEdit={isEnabledEdit}
              />
            </>
          ))}
        </S.listCultures>
      )}
      <Modal
        show={modalOpen}
        size="lg"
        aria-labelledby="contained-modal-title-vcenter"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title id="contained-modal-title-vcenter">
            Editar doença.
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Classificação</Form.Label>
              <Form.Control
                type="email"
                placeholder="name@example.com"
                value={selectedDoenca.classificacao}
                onChange={(e) =>
                  handleInputChange("classificacao", e.target.value)
                }
                autoFocus
              />
              <Form.Label>Descrição</Form.Label>

              <Form.Control
                type="text"
                value={selectedDoenca.descricao}
                onChange={(e) => handleInputChange("descricao", e.target.value)}
                autoFocus
              />
              <Form.Label>Nome</Form.Label>

              <Form.Control
                type="text"
                value={selectedDoenca.nome}
                onChange={(e) => handleInputChange("nome", e.target.value)}
                autoFocus
              />
              <Form.Label>Nome Cientifico</Form.Label>

              <Form.Control
                type="text"
                placeholder="name@example.com"
                value={selectedDoenca.nomecientifico}
                onChange={(e) =>
                  handleInputChange("nomecientifico", e.target.value)
                }
                autoFocus
              />
              <Form.Label>Sintomas</Form.Label>

              <Form.Control
                type="text"
                placeholder="name@example.com"
                value={selectedDoenca.sintomas}
                onChange={(e) => handleInputChange("sintomas", e.target.value)}
                autoFocus
              />
              <Form.Label>Imagem</Form.Label>

              <Form.Control type="file" ref={fileInputRef} autoFocus />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => handleCloseModal()}>Close</Button>
          <Button onClick={() => handleSubmit()} variant="success">
            Salvar
          </Button>
        </Modal.Footer>
      </Modal>
    </S.Container>
  );
};

export default Doencas;
