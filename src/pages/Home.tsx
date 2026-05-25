import { useState, useEffect } from 'react';
import { Menu, X, Calendar, User, Snowflake } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import FundoGelo from '../assets/gelo.png'; 
import LogoGelo from '../assets/logoo.png';

export default function Home() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [secaoAtiva, setSecaoAtiva] = useState('home');
  const [modalAtivo, setModalAtivo] = useState<string | null>(null); // Apenas adicionei este estado
  const navigate = useNavigate();

  // ================= LÓGICA DE PROTEÇÃO DE ROTA =================
  const handleFazerPedido = () => {
    const tokenDoUsuario = localStorage.getItem('tokenGeloAaziz');
    if (tokenDoUsuario) {
      navigate('/pedido'); 
    } else {
      navigate('/login'); 
    }
  };

  useEffect(() => {
    const lidarComRolagem = () => {
      const secaoQuemSomos = document.getElementById('quem-somos');
      if (secaoQuemSomos) {
        const posicao = secaoQuemSomos.getBoundingClientRect().top;
        if (posicao <= window.innerHeight / 2) {
          setSecaoAtiva('quem-somos');
        } else {
          setSecaoAtiva('home');
        }
      }
    };

    window.addEventListener('scroll', lidarComRolagem);
    return () => window.removeEventListener('scroll', lidarComRolagem);
  }, []);

  const irParaHome = () => {
    setMenuAberto(false); 
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };

  const irParaQuemSomos = () => {
    setMenuAberto(false); 
    const secao = document.getElementById('quem-somos');
    if (secao) {
      secao.scrollIntoView({ behavior: 'smooth' }); 
    }
  };

  // ================= ESTILOS DOS BOTÕES =================
  const estiloInativoCapa = "text-[#0a2540] font-bold text-[15px] uppercase tracking-widest hover:text-blue-700 transition-colors px-4 py-2 cursor-pointer";
  const estiloInativoQuemSomos = "text-[#0a2540] font-bold text-[15px] uppercase tracking-widest hover:text-white transition-colors px-4 py-2 cursor-pointer";
  const estiloAtivo = "bg-[#1a365d] text-white font-bold text-[15px] uppercase tracking-widest px-6 py-2 rounded-full shadow-md transition-all duration-300 transform scale-105 cursor-pointer";

  return (
    <div className="min-h-screen w-full overflow-x-hidden font-sans relative">
      
      {/* MENU LATERAL CELULAR */}
      {menuAberto && (
        <div 
          className="fixed inset-0 bg-black/30 z-40 md:hidden transition-opacity"
          onClick={() => setMenuAberto(false)}
        />
      )}

      <div 
        className={`fixed top-0 right-0 h-full w-[280px] bg-[#080514] z-50 transform transition-transform duration-300 ease-in-out flex flex-col p-10 shadow-2xl md:hidden ${
          menuAberto ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end mb-12">
          <X 
            className="h-10 w-10 text-white cursor-pointer hover:text-gray-400 transition-colors" 
            onClick={() => setMenuAberto(false)} 
          />
        </div>

        <nav className="flex flex-col gap-8">
          <span className="text-white/60 text-2xl tracking-widest uppercase mb-4 fonte-glacial">
            Menu
          </span>
          <button onClick={irParaHome} className="text-left text-white text-2xl tracking-[0.1em] uppercase hover:text-[#7ab7d7] transition-colors fonte-glacial">
            Home
          </button>
          <button onClick={irParaQuemSomos} className="text-left text-white text-2xl tracking-[0.1em] uppercase hover:text-[#7ab7d7] transition-colors fonte-glacial">
            Quem Somos?
          </button>
          <Link to="/login" className="text-white text-2xl tracking-[0.1em] uppercase hover:text-[#7ab7d7] transition-colors fonte-glacial">
            Login
          </Link>
          <Link to="/cadastro" className="text-white text-2xl tracking-[0.1em] uppercase hover:text-[#7ab7d7] transition-colors fonte-glacial">
            Cadastro
          </Link>
        </nav>
      </div>

      
      {/* SEÇÃO 1: HERO */}
      <section id="home" className="flex flex-col md:flex-row min-h-screen relative">
        <div className="w-full md:w-1/2 bg-[#dcf2f9] flex flex-col justify-center px-10 md:px-20 py-12 relative">
          <div className="absolute top-8 right-8 md:hidden z-20">
            <Menu className="h-8 w-8 text-[#0a2540] cursor-pointer" onClick={() => setMenuAberto(true)} />
          </div>

          <div className="absolute top-8 left-10 md:left-20 z-20">
            <img 
              src={LogoGelo} 
              alt="Logo Gelo Aaziz" 
              className="h-32 w-auto object-contain cursor-pointer hover:scale-105 transition-transform" 
              onClick={irParaHome}
              title="Voltar ao início"
            />
          </div>

          <div className="mt-16 md:mt-0">
            <h1 className="text-5xl md:text-[85px] fonte-glacial text-[#0a2540] leading-[1.1] mb-6">
              Gelo de <br /> qualidade para <br /> seu negócio
            </h1>
            <p className="text-[#0a2540] text-lg md:text-3xl mb-10 max-w-md">
              Praticidade e entrega agendada para você nunca ficar sem estoque.
            </p>
            
            <button 
              onClick={handleFazerPedido} 
              className="inline-block bg-[#1a365d] text-white text-xl md:text-2xl font-medium px-10 py-4 rounded-md hover:bg-blue-900 transition-colors shadow-lg"
            >
              Fazer meu pedido
            </button>
          </div>
        </div>

        <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen">
          <nav className="absolute top-10 right-10 z-20 hidden md:flex items-center gap-4">
            <button onClick={irParaHome} className={secaoAtiva === 'home' ? estiloAtivo : estiloInativoCapa}>
              Home
            </button>
            <button onClick={irParaQuemSomos} className={secaoAtiva === 'quem-somos' ? estiloAtivo : estiloInativoCapa}>
              Quem Somos?
            </button>
            <Link to="/login" className="text-[#0a2540] font-bold text-[15px] uppercase tracking-widest hover:text-blue-700 transition-colors ml-4">
              Login
            </Link>
            <Link to="/cadastro" className="text-[#0a2540] font-bold text-[15px] uppercase tracking-widest hover:text-blue-700 transition-colors ml-4">
              Cadastro
            </Link>
          </nav>
          <img src={FundoGelo} alt="Cubos de gelo cristalino" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </section>


      {/* SEÇÃO 2: QUEM SOMOS */}
      <section id="quem-somos" className="min-h-screen w-full bg-gradient-to-b from-[#6ca6ca] to-[#1c3053] flex flex-col items-center py-16 px-4 md:px-10 relative">
        <div className="absolute top-8 right-8 md:hidden z-20">
          <Menu className="h-8 w-8 text-[#0a2540] cursor-pointer" onClick={() => setMenuAberto(true)} />
        </div>

        <nav className="absolute top-10 right-10 z-20 hidden md:flex items-center gap-4">
          <button onClick={irParaHome} className={secaoAtiva === 'home' ? estiloAtivo : estiloInativoQuemSomos}>
            Home
          </button>
          <button onClick={irParaQuemSomos} className={secaoAtiva === 'quem-somos' ? estiloAtivo : estiloInativoQuemSomos}>
            Quem Somos?
          </button>
          <Link to="/login" className="text-[#0a2540] font-bold text-[15px] uppercase tracking-widest hover:text-white transition-colors ml-4">
            Login
          </Link>
          <Link to="/cadastro" className="text-[#0a2540] font-bold text-[15px] uppercase tracking-widest hover:text-white transition-colors ml-4">
            Cadastro
          </Link>
        </nav>

        <div className="absolute top-8 left-10 md:left-20 z-20">
          <img 
            src={LogoGelo} 
            alt="Logo Gelo Aaziz" 
            className="h-32 w-auto object-contain cursor-pointer hover:scale-105 transition-transform" 
            onClick={irParaHome}
            title="Voltar ao início"
          />
        </div>

        <div className="w-full max-w-6xl flex justify-center items-center mb-12 mt-12 md:mt-0">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0a2540] uppercase tracking-wide">
            Quem Somos?
          </h2>
        </div>

        <div className="bg-[#b9dce7] max-w-5xl w-full rounded-[30px] p-8 md:p-14 shadow-2xl mt-8">
          <h3 className="text-3xl md:text-4xl font-medium text-[#1a365d] mb-8">
            Bem-vindo à Gelo Aaziz!
          </h3>
          <p className="text-[#1a365d] text-lg md:text-xl leading-relaxed mb-12">
            Em 2017, um casal visionário decidiu abrir uma pequena fábrica de gelo, percebendo a crescente demanda por gelo de qualidade em bares e eventos locais. Com apenas uma máquina e muita determinação, começaram a produzir gelo cristalino. Rapidamente, a empresa ganhou popularidade pela pureza e durabilidade do gelo, e o negócio está crescendo, mantendo o mesmo cuidado e dedicação que a tornaram um sucesso desde o início.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
            {[
                { title: 'Objetivos', icon: <Snowflake className="h-16 w-16 text-[#3b82f6]" /> },
                { title: 'Valores', icon: <User className="h-16 w-16 text-[#00668c]" /> },
                { title: 'Serviços', icon: <Calendar className="h-16 w-16 text-[#1a365d]" /> }
            ].map((item) => (
              <div 
                key={item.title}
                onClick={() => setModalAtivo(item.title)} // Ação do clique
                className="bg-[#dcf2f9] rounded-3xl p-8 flex flex-col items-center justify-center shadow-sm cursor-pointer hover:-translate-y-2 transition-transform duration-300" // Efeito Hover
              >
                <h4 className="text-2xl text-[#1a365d] mb-6">{item.title}</h4>
                {item.icon}
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* MODAL GERAL */}
      {modalAtivo && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4" onClick={() => setModalAtivo(null)}>
          <div className="bg-white p-8 rounded-[30px] w-full max-w-lg shadow-2xl max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <h3 className="text-2xl font-bold mb-4 text-[#1a365d]">{modalAtivo}</h3>
            
            {modalAtivo === 'Valores' ? (
              <div className="text-gray-700 space-y-3">
                <p><strong>Qualidade:</strong> Produzir gelo puro e cristalino, garantindo a máxima segurança e frescor em cada cubo.</p>
                <p><strong>Confiança:</strong> Compromisso em entregar um produto que nossos clientes podem contar, sempre mantendo altos padrões.</p>
                <p><strong>Sustentabilidade:</strong> Minimizar o impacto ambiental através de práticas ecológicas na produção e distribuição.</p>
                <p><strong>Inovação:</strong> Investir em tecnologia para melhorar constantemente nossos processos e oferecer o melhor produto.</p>
                <p><strong>Responsabilidade Social:</strong> Contribuir positivamente para a comunidade, apoiando causas locais e promovendo o bem-estar.</p>
                <p><strong>Transparência:</strong> Manter uma comunicação clara e aberta com nossos clientes, parceiros e colaboradores.</p>
              </div>
            ) : modalAtivo === 'Objetivos' ? (
              <div className="text-gray-700 space-y-3">
                <p><strong>Expansão de Mercado:</strong> Aumentar a presença da marca em novos mercados e regiões, ampliando a base de clientes.</p>
                <p><strong>Sustentabilidade Operacional:</strong> Implementar práticas de produção mais sustentáveis, reduzindo o consumo de energia e recursos naturais.</p>
                <p><strong>Excelência em Serviço:</strong> Garantir um atendimento ao cliente de alta qualidade, focado na rapidez e na eficiência das entregas.</p>
                <p><strong>Diversificação de Produtos:</strong> Desenvolver novos formatos e tipos de gelo para atender a diferentes necessidades.</p>
                <p><strong>Melhoria Contínua:</strong> Investir em treinamento e desenvolvimento para a equipe.</p>
                <p><strong>Parcerias Estratégicas:</strong> Formar alianças com empresas de alimentos e bebidas para fortalecer o posicionamento no mercado.</p>
              </div>
            ) : modalAtivo === 'Serviços' ? (
              <div className="text-gray-700 space-y-3">
                <p><strong>Entrega Rápida:</strong> Serviço de entrega para bares, restaurantes, supermercados e eventos com transporte refrigerado.</p>
                <p><strong>Atendimento a Grandes Eventos:</strong> Suporte especializado para eventos de grande porte, garantindo fornecimento constante de gelo.</p>
                <p><strong>Venda no Atacado e Varejo:</strong> Atendimento tanto para grandes empresas quanto para clientes menores.</p>
                <p><strong>Aluguel de Freezers:</strong> Disponibilização de freezers para conservação de gelo em festas e eventos.</p>
                <p><strong>Consultoria em Logística:</strong> Auxílio na escolha do tipo de gelo adequado e no planejamento logístico.</p>
              </div>
            ) : null}

            <button onClick={() => setModalAtivo(null)} className="mt-6 w-full bg-[#1a365d] text-white py-2 rounded-lg hover:bg-blue-900 transition-colors">
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}