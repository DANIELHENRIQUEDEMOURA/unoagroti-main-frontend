import React, { useState } from "react";
import Input from "../Input/index";
import Button from "../Button/index";
import * as C from "./styles";
import { Link, useNavigate, Router, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import api from "../../services/axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import usePath from "../../hooks/usePath";

const Login = () => {
  const { handleSetUser } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const route = useLocation();
  console.log(route.pathname, "pathname");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    // if (!email | !senha) {
    //   setError("Preencha todos os campos");
    //   return;
    // }
  };
  const onSubmit = async (data) => {
    const data2 = {
      email: data["email"],
      password: data["password"],
    };
    try {
      const res = await api.post("/login", data2);
      console.log(res, "res");
      if (res.data) {
        await handleSetUser(res.data[0]);
        navigate("/home");
        toast.success("Bem vindo!", {
          position: toast.POSITION.TOP_RIGHT,
        });
      }
    } catch (error) {
      if (error.request.status === 404) {
        toast.error("Usuário não encontrado!", {
          position: toast.POSITION.TOP_RIGHT,
        });
      }
      console.log(error);
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <C.Container>
        <div>
          <img src="ps2.svg" alt="" />
        </div>
        <C.Label>
          {route.pathname === "/Login" ? "Entrar" : "Cadastrar-se"}
        </C.Label>
        <C.Content>
          <input
            type="email"
            className="input"
            {...register("email", { required: true })}
            placeholder="Digite seu E-mail"
          />
          {errors?.email && (
            <C.labelError className="error-message">
              E-mail é obrigatório.
            </C.labelError>
          )}
          <input
            type="password"
            className="input"
            {...register("password", { required: true })}
            placeholder="Digite sua senha"
          />
          {errors?.password && (
            <C.labelError className="error-message">
              Senha é obrigatória.
            </C.labelError>
          )}
          <C.labelError>{error}</C.labelError>
          <button type="Submit">Entrar</button>
          <C.LabelSignup>
            Não tem uma conta?
            <C.Strong>
              <Link to="/signup">&nbsp;Registre-se</Link>
            </C.Strong>
          </C.LabelSignup>
        </C.Content>
      </C.Container>
    </form>
  );
};

export default Login;
