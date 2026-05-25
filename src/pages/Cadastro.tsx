import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LogoGelo from '../assets/logoo.png';

export default function Cadastro() {
  const navigate = useNavigate();
  
  // 1. Estados para guardar os dados
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    senha: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // 2. Função que fala com a sua API C#
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
const response = await fetch('http://localhost:5229/api/usuarios/cadastro', {        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: formData.nome,
          email: formData.email,
          senha: formData.senha
          // Nota: Telefone você pode adicionar no seu Model Usuario.cs depois
        })
      });

      if (response.ok) {
        alert('Cadastro realizado com sucesso!');
        navigate('/login'); // Leva para o login após cadastrar
      } else {
        alert('Erro ao cadastrar. Tente novamente.');
      }
    } catch (error) {
      console.error('Erro na conexão:', error);
      alert('Não foi possível conectar ao servidor.');
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#7ab7d7] via-[#568fb5] to-[#120d36] flex flex-col items-center relative font-sans px-4 pb-10">
      
      <Link to="/" className="absolute top-8 left-8 text-black font-medium text-lg tracking-widest hover:opacity-70 transition-opacity">VOLTAR</Link>

      <div className="flex flex-col items-center mt-12 mb-8">
        <img src={LogoGelo} alt="Logo Gelo Aaziz" className="h-20 w-auto mb-4" />
        <h1 className="text-5xl tracking-[0.1em] text-black uppercase fonte-glacial">Cadastro</h1>
      </div>

      <div className="bg-[#fcfcfc] w-full max-w-[600px] rounded-[20px] p-8 shadow-2xl mt-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-gray-800 mb-1 font-medium">Nome</label>
            <input name="nome" onChange={handleInputChange} type="text" required className="w-full px-4 py-2 border border-gray-400 rounded-lg focus:outline-none focus:border-blue-500 bg-transparent transition-colors" />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 font-medium">Telefone</label>
            <input name="telefone" onChange={handleInputChange} type="tel" className="w-full px-4 py-2 border border-gray-400 rounded-lg focus:outline-none focus:border-blue-500 bg-transparent transition-colors" />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 font-medium">E-mail</label>
            <input name="email" onChange={handleInputChange} type="email" required className="w-full px-4 py-2 border border-gray-400 rounded-lg focus:outline-none focus:border-blue-500 bg-transparent transition-colors" />
          </div>

          <div>
            <label className="block text-gray-800 mb-1 font-medium">Senha</label>
            <input name="senha" onChange={handleInputChange} type="password" required className="w-full px-4 py-2 border border-gray-400 rounded-lg focus:outline-none focus:border-blue-500 bg-transparent transition-colors" />
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full bg-[#1a365d] text-white font-medium text-xl py-4 rounded-full hover:bg-blue-900 transition-colors shadow-md"
            >
              Finalizar Cadastro
            </button>
          </div>

        </form>
      </div>

      <div className="flex flex-col items-center gap-3 mt-24">
        <Link to="/login" className="text-white md:text-lg hover:text-gray-300 underline">Ir para o login.</Link>
      </div>
    </div>
  );
}