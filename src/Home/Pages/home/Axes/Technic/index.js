import {useHistory} from "react-router-dom";

import React, { useState } from "react";
import {
    Box,
    Button,
    Collapse,
    Typography,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemText,
} from "@material-ui/core";
import { CheckCircle, ExpandMore } from "@material-ui/icons";
import { green, grey } from "@material-ui/core/colors";

export default function TechnicMenu() {
    let history = useHistory();

    const [selectedOption, setSelectedOption] = useState(null);
    const [expanded, setExpanded] = useState(null);

    const handleSubmit = () => {
        let route;
        switch (selectedOption) {
            case "ground-recommendation":
                route = "/ground-recommendation/home";
                break;
            case "plantshield":
                route = "/plantshield/home";
                break;
            case "greenvision":
                route = "/greenvision/home";
                break;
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
                Selecione o sistema desejado para o <b>Eixo Técnico</b>
            </Typography>

            <List component="nav" aria-label="main mailbox folders">
                {/* Option 1 */}
                <ListItem
                    button
                    onClick={() => handleSelectOption("plantshield")}
                    style={{
                        border: selectedOption === "plantshield" ? `2px solid ${green[500]}` : "2px solid transparent",
                        borderRadius: 8,
                        marginBottom: 8,
                    }}
                >
                    <CheckCircle
                        style={{
                            color: selectedOption === "plantshield" ? green[500] : grey[400],
                            marginRight: 8,
                        }}
                    />
                    <ListItemText primary="Recomendação de produtos para controle de pragas da cultura do milho" />
                    <ExpandMore />
                </ListItem>
                <Collapse in={expanded === "plantshield"} timeout="auto" unmountOnExit>
                    <Card>
                        <CardContent>
                            <Typography variant="body2" color="textSecondary" component="p">
                                O protótipo visa prover recomendações de produtos agroquímicos e agrobiológicos adequadas com
                                melhorias em arquitetura, disponibilização dos dados via API, e a construção de um
                                aplicativo para web e mobile, visando torná-lo mais acessível e efetivo.
                            </Typography>
                        </CardContent>
                    </Card>
                </Collapse>

                {/* Option 2 */}
                <ListItem
                    button
                    onClick={() => handleSelectOption("ground-recommendation")}
                    style={{
                        border: selectedOption === "ground-recommendation" ? `2px solid ${green[500]}` : "2px solid transparent",
                        borderRadius: 8,
                        marginBottom: 8,
                    }}
                >
                    <CheckCircle
                        style={{
                            color: selectedOption === "ground-recommendation" ? green[500] : grey[400],
                            marginRight: 8,
                        }}
                    />
                    <ListItemText primary="Manejo de adubação" />
                    <ExpandMore />
                </ListItem>
                <Collapse in={expanded === "ground-recommendation"} timeout="auto" unmountOnExit>
                    <Card>
                        <CardContent>
                            <Typography variant="body2" color="textSecondary" component="p">
                                O protótipo oferece auxílio ao agricultor no gerenciamento da lavoura, permitindo manter
                                registros relacionados às safras e seus rendimentos, valores da análises do solo
                                georeferenciado e quanto foi sugerido para a correção.
                            </Typography>
                        </CardContent>
                    </Card>
                </Collapse>

                {/* Option 3 */}
                <ListItem
                    button
                    onClick={() => handleSelectOption("greenvision")}
                    style={{
                        border: selectedOption === "greenvision" ? `2px solid ${green[500]}` : "2px solid transparent",
                        borderRadius: 8,
                        marginBottom: 8,
                    }}
                >
                    <CheckCircle
                        style={{
                            color: selectedOption === "greenvision" ? green[500] : grey[400],
                            marginRight: 8,
                        }}
                    />
                    <ListItemText primary="Recomendação de fungicidas baseado em análises foliares da cultura do milho" />
                    <ExpandMore />
                </ListItem>
                <Collapse in={expanded === "greenvision"} timeout="auto" unmountOnExit>
                    <Card>
                        <CardContent>
                            <Typography variant="body2" color="textSecondary" component="p">
                                A ferramenta é capaz de apoiar a tomada de decisão e o monitoramento
                                do milheto, com recomendações de produtos utilizados e suas dosagens conforme a
                                legislação brasileira.
                            </Typography>
                        </CardContent>
                    </Card>
                </Collapse>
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