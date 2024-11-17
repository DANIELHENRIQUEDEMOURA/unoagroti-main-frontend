import { createContext, useEffect, useState } from "react";
import api from "../services/axios";

export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(()=> {
    const authToken = localStorage.getItem("token")
    if (authToken !== undefined) {
      return JSON.parse(authToken)
    } else {
      return null
    }
  });

  const handleSetUser = (data) => {
    localStorage.setItem("token", JSON.stringify(data));
    setUser(data)
  };
  const signin = async (email, password) => {
    console.log(email, password);
    const usersStorage = JSON.parse(localStorage.getItem("token"));

    // const hasUser = usersStorage?.filter((user) => user.email === email);
    try {
      const res = await api.post("/login", { email, password });
      if (res.data) {
        console.log(res, "RESSSS");
        return res;
      }
    } catch (error) {
      console.log(error);
    }
  };

  const signup = (email, password) => {
    const usersStorage = JSON.parse(localStorage.getItem("token"));

    const hasUser = usersStorage?.filter((user) => user.email === email);

    if (hasUser?.length) {
      return "Já tem uma conta com esse E-mail";
    }

    let newUser;

    if (usersStorage) {
      newUser = [...usersStorage, { email, password }];
    } else {
      newUser = [{ email, password }];
    }

    localStorage.setItem("token", JSON.stringify(newUser));

    return;
  };

  const signout = () => {
    setUser(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ user, signed: !!user, signin, signup, signout, handleSetUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};
