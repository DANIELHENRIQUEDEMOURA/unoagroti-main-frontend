import React from "react";
import PropTypes from "prop-types";
import { Box } from "@material-ui/core";
import ApiService from "../service";

/**
 * IframeWrapper - Componente para encapsular iframes de sistemas externos.
 *
 * @param {string} src - A URL do sistema externo a ser carregado no iframe.
 * @param {string} title - O título ou descrição do sistema carregado.
 * @param {object} style - Estilo opcional adicional para o iframe.
 */
const IframeWrapper = ({ src, title, style }) => {
    function sendLoginToIframe() {
        const meuIframe = document.getElementById('iframe-tagri')

        ApiService.get(`${process.env.REACT_APP_TAGRI_URL_RPC}obter-proprios-dados/`, {
            id_usuario: localStorage.getItem("UserId")
        }).then(res => {
            if (res) {
                meuIframe.contentWindow.postMessage(`email=${res.data.email};senha=${res.data.senha}`, '*')
            }
        })
    }
    return (
        <Box
            style={{
                position: "relative",
                width: "100%",
                height: "100vh",
                overflow: "hidden",
                backgroundColor: "#f4f4f4", // Fundo cinza claro
            }}
        >
            <iframe
                src={src}
                title={title}
                style={{
                    width: "100%",
                    height: "100%",
                    border: "none", // Remove a borda do iframe
                    ...style, // Permite adicionar estilos customizados
                }}
                loading="lazy"
                id = "iframe-tagri"
                onLoad={sendLoginToIframe}
            ></iframe>
        </Box>
    );
};

IframeWrapper.propTypes = {
    src: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    style: PropTypes.object,
};

IframeWrapper.defaultProps = {
    style: {},
};

export default IframeWrapper;
