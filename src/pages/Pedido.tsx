import { useState } from 'react';
import { Menu, MessageCircle, Minus, Plus, X, ClipboardList, BarChart3, LogOut, Home, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; 
import LogoGelo from '../assets/logoo.png';
import ModalPedido from '../components/ModalPedido';

// Importando suas fotos
import FotoEscama from '../assets/geloescama.png';
import FotoTubo from '../assets/gelotubo.png';
import FotoCubo from '../assets/gelocubo.png';
import FotoSaborizado from '../assets/saborizado.png';

const catalogo = [
  { id: 'escama', nome: 'Gelo em Escamas', tamanhos: ['5kg', '10kg', '20kg'], foto: FotoEscama },
  { id: 'tubo', nome: 'Gelo em Tubo', tamanhos: ['3kg', '5kg', '10kg', '20kg'], foto: FotoTubo },
  { id: 'cubo', nome: 'Gelo em Cubo', tamanhos: ['3kg', '5kg', '10kg', '20kg'], foto: FotoCubo },
  { id: 'saborizado', nome: 'Gelo Saborizado', tamanhos: ['Unidade'], foto: FotoSaborizado }
];

export default function Pedido() {
  const [dataEntrega, setDataEntrega] = useState<Date | null>(new Date());
  const [carrinho, setCarrinho] = useState<Record<string, number>>({});
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const alterarQtd = (id: string, delta: number) => {
    setCarrinho(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  const itensFormatados = Object.entries(carrinho)
    .filter(([_, qtd]) => qtd > 0)
    .map(([id, qtd]) => {
      const [tipo, tamanho] = id.split('-');
      const produto = catalogo.find(p => p.id === tipo);
      return {
        nome: `${produto?.nome} de ${tamanho}`,
        quantidade: qtd
      };
    });

  const dataFormatada = dataEntrega ? dataEntrega.toLocaleDateString('pt-BR') : 'Data não selecionada';
  const numeroPedido = Math.floor(1000 + Math.random() * 9000).toString();

  return (
    <div className="min-h-screen bg-[#8bd4f0] p-6 md:p-12 relative">
      
      {/* MENU LATERAL (DRAWER) */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)}></div>
          <div className="relative w-64 bg-white h-full shadow-2xl p-6 flex flex-col">
            <button onClick={() => setIsMenuOpen(false)} className="self-end mb-8 text-[#1a365d]">
              <X size={28} />
            </button>
            
            {/* LINKS DO MENU COM O FECHAMENTO AUTOMÁTICO */}
            <nav className="flex flex-col gap-6 text-[#1a365d] font-bold text-lg">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3">
                <Home /> Início
              </Link>
              <Link to="/pedido" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3">
                <Package /> Novo Pedido
              </Link>
              <Link to="/historico" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3">
                <ClipboardList /> Histórico de Pedidos
              </Link>
              <Link to="/relatorios" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3">
                <BarChart3 /> Relatórios
              </Link>
              <hr className="border-gray-200" />
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-red-600">
                <LogOut /> Sair
              </Link>
            </nav>
            
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="flex justify-between items-center mb-16">
        <img src={LogoGelo} className="h-32 md:h-40 drop-shadow-lg" alt="Gelo Aaziz" />
        <Menu className="w-10 h-10 text-[#1a365d] cursor-pointer" onClick={() => setIsMenuOpen(true)} />
      </header>

      {/* GRID DE PRODUTOS */}
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {catalogo.map(prod => (
          <div key={prod.id} className="bg-white/60 p-6 rounded-3xl shadow-xl flex flex-col items-center">
            <h2 className="text-2xl font-black text-[#1a365d] mb-6">{prod.nome}</h2>
            
            <div className="w-full h-48 bg-white rounded-2xl mb-6 flex items-center justify-center overflow-hidden">
              <img src={prod.foto} alt={prod.nome} className="w-full h-full object-contain p-2" />
            </div>
            
            <div className="w-full space-y-4">
              {prod.tamanhos.map(tam => {
                const itemId = `${prod.id}-${tam}`;
                return (
                  <div key={tam} className="flex items-center justify-between bg-white px-4 py-3 rounded-xl shadow-sm">
                    <span className="font-bold text-[#1a365d]">{tam}</span>
                    <div className="flex items-center gap-3">
                      <button onClick={() => alterarQtd(itemId, -1)} className="p-2 bg-[#1a365d] text-white rounded-lg"><Minus size={18}/></button>
                      <span className="w-8 text-center font-black text-xl">{carrinho[itemId] || 0}</span>
                      <button onClick={() => alterarQtd(itemId, 1)} className="p-2 bg-[#1a365d] text-white rounded-lg"><Plus size={18}/></button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </main>

      {/* CALENDÁRIO CENTRALIZADO */}
      <div className="flex flex-col items-center mt-10 w-full px-4 mb-16">
        <h3 className="text-4xl font-black text-[#1a365d] mb-20 uppercase">Agendar Entrega</h3>
        
        <div className="flex justify-center w-full">
          <div className="bg-white p-6 rounded-3xl shadow-2xl inline-block">
            <Calendar 
              onChange={(value) => setDataEntrega(value as Date)} 
              value={dataEntrega} 
              className="!border-none !font-sans text-lg"
            />
          </div>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="mt-12 bg-[#0a1526] text-white w-full max-w-lg py-6 rounded-2xl flex items-center justify-center gap-4 text-xl font-bold hover:scale-105 transition-transform shadow-2xl"
        >
          <MessageCircle size={28} className="text-green-500" /> CONFIRMAR PEDIDO
        </button>
      </div>

      {/* RENDERIZAÇÃO DO MODAL */}
      <ModalPedido 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        dataAgendada={dataFormatada}
        itensPedido={itensFormatados}
        numeroPedido={numeroPedido}
      />

    </div>
  );
}