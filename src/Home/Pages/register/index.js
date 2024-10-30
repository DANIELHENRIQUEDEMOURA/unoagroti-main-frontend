import React from 'react';
import Avatar from '@material-ui/core/Avatar';
import Button from '@material-ui/core/Button';
import CssBaseline from '@material-ui/core/CssBaseline';
import TextField from '@material-ui/core/TextField';
import Grid from '@material-ui/core/Grid';
import LockOutlinedIcon from '@material-ui/icons/LockOutlined';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';
import Container from '@material-ui/core/Container';
import {Link, useHistory, useLocation} from "react-router-dom";
import {useForm} from "react-hook-form";
import ApiService from "../../../service";
import {toast} from "react-toastify";

const useStyles = makeStyles((theme) => ({
    paper: {
        marginTop: theme.spacing(8),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    avatar: {
        margin: theme.spacing(10),
        backgroundColor: theme.palette.secondary.main,
    },
    form: {
        width: '100%', // Fix IE 11 issue.
        marginTop: theme.spacing(3),
    },
    access: {
        marginBottom: theme.spacing(3),
        color: "forestgreen"
    },
    submit: {
        margin: theme.spacing(5, 0, 5),
        color: "white"
    },
}));

export default function RegisterPage({useAuth}) {
    const classes = useStyles();
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    let history = useHistory();
    let auth = useAuth();

    const onSubmit = async (data) => {
        data.id_grupo_usuario = 2;//grupo geral
        console.log(data);
        let response = await ApiService.post(data, `${process.env.REACT_APP_TAGRI_URL_REST}`+'usuario-from-login/');
        if (response?.status !== 200) {
            toast.error(response.data.message, {
                position: toast.POSITION.TOP_RIGHT,
            });
            return;
        }

        toast.success('Usuário criado com sucesso!', {
            position: toast.POSITION.TOP_RIGHT,
        });

        response = await ApiService.post(data, `${process.env.REACT_APP_TAGRI_URL_RPC}`+'login/');
        if (response?.status !== 200) {
            toast.error(response.data.message, {
                position: toast.POSITION.TOP_RIGHT,
            });
            return
        }

        toast.success('Autenticado com sucesso!', {
            position: toast.POSITION.TOP_RIGHT,
        });

        localStorage.setItem('AuthorizationToken', response.data.token);

        auth.signin(() => {
            history.replace('/home');
        });
    }

    return (
        <Container component="main" maxWidth="xs">
            <CssBaseline />
            <div className={classes.paper}>
                <Avatar className={classes.avatar}>
                    <LockOutlinedIcon/>
                </Avatar>
                <div className={classes.access}>
                    <Typography component="h1" variant="h6">
                        Criar conta
                    </Typography>
                </div>
                <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                {...register('nome', {required: true, minLength: 3})}
                                name="nome"
                                variant="outlined"
                                fullWidth
                                id="nome"
                                label="Usuário"
                                error={!!errors['nome']}
                                helperText={errors['nome']?.message}
                                autoFocus
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                {...register('email', {required: true, minLength: 3})}
                                variant="outlined"
                                fullWidth
                                id="email"
                                label="Email"
                                type={'email'}
                                name="email"
                                autoComplete="email"
                                error={!!errors['email']}
                                helperText={errors['email']?.message}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                {...register('senha', {required: true, minLength: 3})}
                                variant="outlined"
                                fullWidth
                                name="senha"
                                label="Senha"
                                type="password"
                                id="senha"
                                autoComplete="current-password"
                                error={!!errors['senha']}
                                helperText={errors['senha']?.message}
                            />
                        </Grid>
                    </Grid>
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        color="primary"
                        className={classes.submit}
                    >
                        Registrar-se
                    </Button>
                    <Grid container justifyContent="center">
                        <Grid item>
                            <Link to={'login'} variant="body2">
                                <Typography>
                                    <b>Já sou cadastrado</b>
                                </Typography>

                            </Link>
                        </Grid>
                    </Grid>
                </form>
            </div>
        </Container>
);
}