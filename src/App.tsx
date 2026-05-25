import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import EsqueceuSenha from './pages/EsqueceuSenha';
import Cadastro from './pages/Cadastro';
import Pedido from './pages/Pedido';
import Historico from './pages/Historico';
import Relatorios from './pages/Relatorios'; // <-- Importação da tela de relatórios

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/esqueceu-senha" element={<EsqueceuSenha />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/pedido" element={<Pedido />} />
        <Route path="/historico" element={<Historico />} />
        <Route path="/relatorios" element={<Relatorios />} /> {/* <-- Rota para os relatórios */}
      </Routes>
    </BrowserRouter>
  )
}