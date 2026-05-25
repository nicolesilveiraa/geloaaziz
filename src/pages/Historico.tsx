import { useState } from 'react';
import { Menu, X, ClipboardList, BarChart3, LogOut, Home, Calendar as CalendarIcon, Package, Clock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import LogoGelo from '../assets/logoo.png'; 

export default function Historico() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Novos dados simulados com todos os detalhes exigidos e SEM valores financeiros
  const meusPedidos = [
    { 
      id: '1045', 
      dataPedido: '24/05/2026',
      dataEntrega: '28/05/2026', 
      status: 'Agendado',
      itens: [
        { nome: 'Gelo em Escamas de 20kg', quantidade: 15 },
        { nome: 'Gelo em Tubo de 5kg', quantidade: 2 }
      ]
    },
    { 
      id: '0982', 
      dataPedido: '02/05/2026',
      dataEntrega: '10/05/2026', 
      status: 'Entregue',
      itens: [
        { nome: 'Gelo em Cubo de 10kg', quantidade: 5 },
        { nome: 'Gelo Saborizado', quantidade: 10 }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#8bd4f0] p-6 md:p-12 relative font-sans">
      
      {/* MENU LATERAL */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)}></div>
          <div className="relative w-64 bg-white h-full shadow-2xl p-6 flex flex-col">
            <button onClick={() => setIsMenuOpen(false)} className="self-end mb-8 text-[#1a365d]">
              <X size={28} />
            </button>
            <nav className="flex flex-col gap-6 text-[#1a365d] font-bold text-lg">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3"><Home /> Início</Link>
              <Link to="/pedido" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3"><Package /> Novo Pedido</Link>
              <Link to="/historico" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3"><ClipboardList /> Histórico de Pedidos</Link>
              <Link to="/relatorios" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3"><BarChart3 /> Relatórios</Link>
              <hr className="border-gray-200" />
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-3 text-red-600"><LogOut /> Sair</Link>
            </nav>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="flex justify-between items-center mb-12">
        <img src={LogoGelo} alt="Logo Gelo Aaziz" className="h-24 md:h-32 drop-shadow-lg object-contain" />
        <Menu className="w-10 h-10 text-[#1a365d] cursor-pointer" onClick={() => setIsMenuOpen(true)} />
      </header>

      {/* CONTEÚDO */}
      <main className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-10">
          <ClipboardList className="text-[#1a365d] w-10 h-10" />
          <h1 className="text-4xl font-black text-[#1a365d] uppercase tracking-wide">Histórico de Pedidos</h1>
        </div>

        <div className="space-y-8 mb-20">
          {meusPedidos.map((pedido) => {
            // Calcula o total de itens somando a quantidade de cada produto do pedido
            const totalItens = pedido.itens.reduce((acc, item) => acc + item.quantidade, 0);

            return (
              <div key={pedido.id} className="bg-white/90 backdrop-blur-sm p-6 md:p-8 rounded-3xl shadow-xl border border-white flex flex-col gap-6 transition-all hover:shadow-2xl">
                
                {/* Cabeçalho do Card (ID e Status) */}
                <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                  <h2 className="text-2xl font-black text-[#1a365d]">Pedido #{pedido.id}</h2>
                  <span className={`px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 ${
                    pedido.status === 'Entregue' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-[#1a365d]'
                  }`}>
                    {pedido.status === 'Entregue' ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                    {pedido.status}
                  </span>
                </div>

                {/* Datas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#1a365d]">
                  <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                    <span className="block text-xs text-gray-500 font-bold uppercase mb-1">Data do Pedido</span>
                    <span className="font-semibold flex items-center gap-2">
                      <CalendarIcon size={18} className="text-blue-500" /> 
                      {pedido.dataPedido}
                    </span>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-xl border border-blue-100">
                    <span className="block text-xs text-gray-500 font-bold uppercase mb-1">Agendado para Entrega</span>
                    <span className="font-semibold flex items-center gap-2">
                      <CalendarIcon size={18} className="text-green-500" /> 
                      {pedido.dataEntrega}
                    </span>
                  </div>
                </div>

                {/* Lista de Itens e Total */}
                <div className="bg-[#f8fbff] p-5 rounded-2xl border border-blue-100">
                  <span className="block text-sm text-gray-400 font-bold uppercase mb-3 tracking-wider">Resumo dos Itens</span>
                  
                  <ul className="space-y-2 mb-4">
                    {pedido.itens.map((item, index) => (
                      <li key={index} className="font-bold text-[#1a365d] flex items-center gap-3 text-lg">
                        <span className="bg-[#8bd4f0] text-[#1a365d] px-3 py-1 rounded-lg text-sm">{item.quantidade}x</span>
                        {item.nome}
                      </li>
                    ))}
                  </ul>

                  {/* Linha de Totalizador (Sem valor R$) */}
                  <div className="pt-4 border-t border-blue-200 flex justify-between items-center">
                    <span className="font-bold text-gray-500 uppercase text-sm">Total de unidades</span>
                    <span className="text-2xl font-black text-[#1a365d]">{totalItens}</span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </main>

    </div>
  );
}