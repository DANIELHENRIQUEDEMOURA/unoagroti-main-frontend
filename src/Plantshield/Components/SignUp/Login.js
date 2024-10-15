import React, { useState } from "react";
import Input from "../Input/index";
import Button from "../Button/index";
import { FormProvider, useForm } from "react-hook-form";

import * as C from "./styles";
import { Link, useNavigate, Router } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import api from "../../services/axios";
const SignUp = () => {
  const { handleSetUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = async (data) => {
    const data2 = {
      nome: data["name"],
      senha: data["password"],
      email: data["email"],
      admin: false,
      telefone: 232323,
      status: false,
    };
    try {
      const res = await api.post("/usuarios/create", data2);
      console.log(res, "RES");
      if (res) {
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
    }
    console.log(data);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <C.Container>
        <div>
          <img src="ps2.svg" alt="" />
        </div>
        <C.Label>Cadastre-se</C.Label>

        <C.Content>
          <input
            className="input"
            placeholder="Digite seu nome"
            type="text"
            {...register("name", {
              required: true,
            })}
          />

          {errors?.name && (
            <C.labelError className="error-message">
              Nome é obrigatório.
            </C.labelError>
          )}

          <input
            type="email"
            className="input"
            {...register("email", { required: true })}
            placeholder="Digite seu E-mail"
          />
          {errors?.email && (
            <C.labelError className="error-message">
              Email é obrigatório.
            </C.labelError>
          )}
          <input
            type="password"
            {...register("password", { required: true })}
            placeholder="Digite sua Senha"
          />
          {errors?.password && (
            <C.labelError className="error-message">
              Password é obrigatório.
            </C.labelError>
          )}
          <input
            type="password"
            placeholder="Confirme sua senha"
            {...register("password2", { required: true })}
          />
          {errors?.password2 && (
            <C.labelError className="error-message">
              Confirm password é obrigatório.
            </C.labelError>
          )}

          <button type="submit">Cadastrar</button>
          <C.LabelSignup>
            Já tem uma conta?
            <C.Strong>
              <Link to="/Login">&nbsp;Clique aqui!</Link>
            </C.Strong>
          </C.LabelSignup>
        </C.Content>
      </C.Container>
    </form>
  );
};

export default SignUp;
