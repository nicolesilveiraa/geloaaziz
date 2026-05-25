import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LogoGelo from '../assets/logoo.png'; 

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  // Função simplificada: Acesso liberado para qualquer um!
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Apenas redireciona, sem validar nada na API
    console.log("Acesso liberado para:", email);
    navigate('/pedido');
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#7ab7d7] via-[#568fb5] to-[#120d36] flex flex-col items-center relative font-sans px-4 pb-10">
      
      {/* Botão VOLTAR */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 md:top-12 md:left-12 text-black font-medium text-lg tracking-widest hover:opacity-70 transition-opacity"
      >
        VOLTAR
      </Link>

      {/* Cabeçalho */}
      <div className="flex flex-col items-center mt-16 md:mt-20 mb-12">
        <img src={LogoGelo} alt="Logo Gelo Aaziz" className="h-20 md:h-24 w-auto object-contain mb-8" />
        <h1 className="text-4xl md:text-5xl tracking-[0.15em] text-black uppercase fonte-glacial">
          Login
        </h1>
      </div>

      {/* Cartão de Login */}
      <div className="bg-[#fcfcfc] w-full max-w-[600px] rounded-[20px] p-10 md:p-14 shadow-2xl mt-4">
        <form onSubmit={handleLogin} className="space-y-6">
          
          <div>
            <label className="block text-gray-800 mb-2 font-medium">E-mail</label>
            <input 
              type="email" 
              
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:outline-none focus:border-blue-500 bg-transparent transition-colors"
            />
          </div>

          <div>
            <label className="block text-gray-800 mb-2 font-medium">Senha</label>
            <input 
              type="password" 
              
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:outline-none focus:border-blue-500 bg-transparent transition-colors"
            />
          </div>

         <button 
            type="submit"
            className="w-full bg-[#1a365d] text-white font-medium text-xl py-4 rounded-full hover:bg-blue-900 transition-colors mt-2 shadow-md flex items-center justify-center"
          >
            Entrar
          </button>
        </form>
      </div>

      {/* Links de Rodapé */}
      <div className="flex flex-col items-center gap-3 mt-24">
        <Link to="/cadastro" className="text-white md:text-lg hover:text-gray-300 underline underline-offset-4 decoration-1 transition-colors">
          Não tem cadastro? Faça agora.
        </Link>
        <Link to="/esqueceu-senha" className="text-white md:text-lg hover:text-gray-300 underline underline-offset-4 decoration-1 transition-colors">
          Esqueceu a senha?
        </Link>
      </div>
    </div>
  );
}