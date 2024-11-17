import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import Home from "./Components/Home";
import Login from "../src/Components/Login/Login";
import Navbar from "../src/Components/Header/index";
import Footer from "../src/Components/Footer/index";
import ParteCulturaMilho from "./Components/ParteCulturaMilho";
import PragasDoencas from "./Components/PragasDoencas";
import Pragas from "./Components/Pragas";
import Doencas from "./Components/Doencas";
import ProductTabs from "./Components/Tabs";
import useAuth from "./hooks/useAuth";
import SignUp from "./Components/SignUp/Login";
import Configuracoes from "./Components/Configuracoes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.min.css";

const App = () => {
  const { user } = useAuth();

  return (
    <Router>
      {user?.id && <Navbar />}
      <ToastContainer />
      <Routes>
        <Route
          path="/plantshield/home"
          element={user?.id ? <Home /> : <Navigate to="/login" />}
        />
        <Route path="parte-cultura-milho" element={<ParteCulturaMilho />} />
        <Route path="pragas-doencas" element={<PragasDoencas />} />
        <Route path="pragas-list/" element={<Pragas />} />
        <Route path="pragas/" element={<Pragas />} />
        <Route path="doencas/" element={<Doencas />} />
        <Route path="configuracoes/" element={<Configuracoes />} />
        <Route path="doencas-list/" element={<Doencas />} />
        <Route path="/login" element={<Login />} />
        <Route path="/recomendacao/:nome" element={<ProductTabs />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
      {user?.id && <Footer />}
    </Router>
  );
};

export default App;
