import {useHistory} from "react-router-dom";

import React, { useState } from "react";
import {
    Box,
    Button,
    Typography,
    List,
} from "@material-ui/core";
import { green, grey } from "@material-ui/core/colors";

export default function EnvironmentMenu() {
    let history = useHistory();

    const [selectedOption, setSelectedOption] = useState(null);
    const [expanded, setExpanded] = useState(null);

    const handleSubmit = () => {
        let route;
        switch (selectedOption) {
            default:
        }

        if (route) {
            history.replace(route);
        }
    };

    const handleSelectOption = (option) => {
        setSelectedOption(option);
        setExpanded(option === expanded ? null : option); // toggle expand/collapse
    };

    return (
        <Box textAlign="left" mt={4} width="100%">
            <Typography variant="h6" gutterBottom>
                Selecione o sistema desejado para o <b>Eixo Ambiental</b>
            </Typography>

            <List component="nav" aria-label="main mailbox folders">
                <Typography variant="h7" gutterBottom>
                    Ops, parece que ainda não temos sistemas para o eixo selecionado :(
                </Typography>
            </List>

            <Box mt={4} textAlign="right">
                <Button
                    variant="contained"
                    color="primary"
                    style={{
                        backgroundColor: selectedOption ? green[500] : grey[400],
                        color: selectedOption ? green[50] : grey[600],
                    }}
                    disabled={!selectedOption}
                    onClick={handleSubmit}
                >
                    Entrar no sistema
                </Button>
            </Box>
        </Box>
    );
}