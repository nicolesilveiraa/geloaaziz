import { Link } from 'react-router-dom';
import LogoGelo from '../assets/logoo.png';

export default function EsqueceuSenha() {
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
        <h1 className="text-3xl md:text-5xl tracking-[0.1em] text-black uppercase fonte-glacial text-center">
          Esqueceu a senha?
        </h1>
      </div>

      {/* Cartão de Recuperação */}
      <div className="bg-[#fcfcfc] w-full max-w-[600px] rounded-[20px] p-10 md:p-14 shadow-2xl mt-4">
        <form className="space-y-8">
          
          <div>
            <h2 className="text-2xl md:text-3xl text-gray-800 mb-6 font-normal">Insira seu e-mail cadastrado</h2>
            <input 
              type="email" 
              className="w-full px-5 py-4 text-lg border border-gray-400 rounded-lg focus:outline-none focus:border-blue-500 bg-transparent transition-colors mb-5"
            />
            <p className="text-gray-900 font-medium text-[16px]">
              Iremos enviar um e-mail para você criar uma nova senha.
            </p>
          </div>

          <button 
            type="button" 
            className="w-full bg-[#1a365d] text-white font-medium text-xl py-4 rounded-full hover:bg-black transition-colors"
          >
            Enviar
          </button>

          
        </form>
      </div>

      {/* Links de Rodapé */}
      <div className="flex flex-col items-center gap-3 mt-24">
        <Link 
          to="/cadastro" 
          className="text-white md:text-lg hover:text-gray-300 underline underline-offset-4 decoration-1 transition-colors"
        >
          Não tem cadastro? Faça agora.
        </Link>
        
        <Link 
          to="/login" 
          className="text-white md:text-lg hover:text-gray-300 underline underline-offset-4 decoration-1 transition-colors"
        >
          Ir para o login.
        </Link>
      </div>

    </div>
  );
}