import {makeStyles} from "@material-ui/core/styles";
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

const useStyles = makeStyles((theme) => ({

}));

export default function EconomicMenu() {
    const classes = useStyles();
    let history = useHistory();

    const onSubmit = async (data) => {

    }

    return (

        <h2>Testando EconomicMenu</h2>
    );
}
