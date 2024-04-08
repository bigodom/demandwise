import { BrowserRouter, Navigate, Route, RouteProps, Routes, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Armario from "./pages/Armario/Armario";
import Funcionario from "./pages/Funcionarios/Funcionario";
import CadastraFuncionario from "./pages/Funcionarios/CadastraFuncionario";
import AtualizaFuncionario from "./pages/Funcionarios/AtualizaFuncionario";
import Estoque from "./pages/Item/Estoque";
import SaidaItens from "./pages/Item/SaidaItens";
import AtualizaItem from "./pages/Item/AtualizaItem";
import { AuthProvider, useAuth } from "./Auth/AuthContext";
import React from "react";
import Register from "./pages/Login/Register";

const AdminRoutes = () => {
  const { authenticated, user } = useAuth();

  return (
    authenticated && user && user.role == 'admin' ? <Outlet /> : <Navigate to="/login" />
  )
};

const RhRoutes = () => {
  const { authenticated, user } = useAuth();

  return (
    authenticated && user && user.role == 'rh' ? <Outlet /> : <Navigate to="/login" />
  )
}

const OwnerRoutes = () => {
  const { authenticated, user } = useAuth();

  return (
    authenticated && user && user.role == '' ? <Outlet /> : <Navigate to="/login" />
  )
}

const AppRoutes = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<><Login /></>} />
          <Route element={<AdminRoutes />}>
            <Route path="/registro" element={<><Navbar /><Register/></>} />
            <Route path="/dashboard" element={<><Navbar /><Dashboard /></>} />
            <Route path="/armario" element={<><Navbar /><Armario /></>} />
            <Route path="/funcionarios" element={<><Navbar /><Funcionario /></>} />
            <Route path="/funcionarios/:tipo" element={<><Navbar /><Funcionario /></>} />
            <Route path="/cadastrarfuncionario" element={<><Navbar /><CadastraFuncionario /></>} />
            <Route path="/atualizarfuncionario/:id" element={<><Navbar /><AtualizaFuncionario /></>} />
            <Route path="/novosfuncionarios" element={<><Navbar /><Funcionario /></>} />
            <Route path="/estoque" element={<><Navbar /><Estoque /></>} />
            <Route path="/saida/:id" element={<><Navbar /><SaidaItens /></>} />
            <Route path="/item/:id" element={<><Navbar /><AtualizaItem /></>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default AppRoutes;