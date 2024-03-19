import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Armario from "./pages/Armario/Armario";
import Funcionario from "./pages/Funcionarios/Funcionario";
import CadastraFuncionario from "./pages/Funcionarios/CadastraFuncionario";
import AtualizaFuncionario from "./pages/Funcionarios/AtualizaFuncionario";
import Estoque from "./pages/Item/Estoque";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<><Navbar/><Login/></>}/>
        <Route path="/register" element={<><Navbar/></>}/>
        <Route path="/dashboard" element={<><Navbar/><Dashboard/></>} />
        <Route path="/armario" element={<><Navbar/><Armario/></>}/>
        <Route path="/" element={<><Navbar/><Login/></>}/>
        <Route path="/funcionarios" element={<><Navbar/><Funcionario/></>} />
        <Route path="/funcionarios/:tipo" element={<><Navbar/><Funcionario/></>} />
        <Route path="/cadastrarfuncionario" element={<><Navbar/><CadastraFuncionario/></>} />
        <Route path="/atualizarfuncionario/:id" element={<><Navbar/><AtualizaFuncionario/></>} />
        <Route path="/novosfuncionarios" element={<><Navbar/><Funcionario/></>} />
        <Route path="/estoque" element={<><Navbar/><Estoque/></>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;