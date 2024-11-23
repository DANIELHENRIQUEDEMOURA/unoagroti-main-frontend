import React, {useState} from 'react';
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
import ApiService from "../../../service";
import {useForm} from "react-hook-form";
import SnackBarComponent from "../../Components/shared/snack-bar";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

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
    access: {
        marginBottom: theme.spacing(3),
        color: "forestgreen"
    },
    form: {
        width: '100%', // Fix IE 11 issue.
        marginTop: theme.spacing(1),
    },
    submit: {
        margin: theme.spacing(5, 0, 5),
        color: "white"
    }
}));

export default function LoginPage({useAuth}) {
    const [snackBarMessage, setSnackBarMessage] = useState('');
    const [snackBarOpen, setSnackBarOpen] = useState(false);
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const classes = useStyles();
    let history = useHistory();
    let auth = useAuth();

    const onSubmit = async (data) => {
        console.log(data)
        let response = await ApiService.post(data, `${process.env.REACT_APP_TAGRI_URL_RPC}`+'login/');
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
        localStorage.setItem('UserId', response.data.user_id);
        document.cookie = `UserId=${response.data.user_id}`;

        auth.signin(() => {
            history.replace('/home');
        });
    }

    return (
        <Container component="main" maxWidth="xs">
            <CssBaseline />
            <div className={classes.paper}>
                <Avatar className={classes.avatar}>
                    <LockOutlinedIcon />
                </Avatar>
                <div className={classes.access}>
                    <Typography component="h1" variant="h6">
                        Acesse sua conta:
                    </Typography>
                </div>
                <SnackBarComponent severity={'error'} message={snackBarMessage} open={snackBarOpen}  />
                <form className={classes.form} onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <TextField
                                {...register('email', {required: true, minLength: 3})}
                                name="email"
                                variant="outlined"
                                fullWidth
                                id="email"
                                label="E-mail"
                                error={!!errors['email']}
                                helperText={errors['email']?.message}
                                autoFocus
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
                        fullWidth
                        type={'submit'}
                        variant="contained"
                        color="primary"
                        className={classes.submit}
                    >
                        Entrar
                    </Button>
                    <Grid container justifyContent="center">
                        <Grid item>
                            <Link to={'register'} variant="body2">
                                <Typography>
                                    Não tem uma conta? <b>Inscrever-se</b>
                                </Typography>
                            </Link>
                        </Grid>
                    </Grid>
                </form>
            </div>
        </Container>
    );
}
