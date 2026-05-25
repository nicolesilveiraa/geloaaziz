import { useState } from 'react';
import { Menu, X, ClipboardList, BarChart3, LogOut, Home, Package, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import LogoGelo from '../assets/logoo.png';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function Relatorios() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [buscaCliente, setBuscaCliente] = useState('');
  const [buscaMes, setBuscaMes] = useState('');

  const dadosTabela = [
    { data: '12/05/2026', tipo: 'Gelo em Escamas', tamanho: '20 KG', qtd: '15' },
    { data: '28/05/2026', tipo: 'Gelo em Tubo', tamanho: '5 KG', qtd: '2' },
    { data: '30/05/2026', tipo: 'Gelo em Cubo', tamanho: '10 KG', qtd: '5' }
  ];

  const gerarPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Relatório de Pedidos - Gelo Aaziz', 14, 22);
    
    doc.setFontSize(11);
    doc.setTextColor(100);
    const textoFiltro = `Cliente: ${buscaCliente || 'Todos'} | Mês: ${buscaMes || 'Todos'}`;
    doc.text(textoFiltro, 14, 30);

    const colunas = ["Data", "Tipo do gelo", "Tamanho do gelo", "Quantidade"];
    const linhas = dadosTabela.map(item => [item.data, item.tipo, item.tamanho, item.qtd]);

    autoTable(doc, {
      head: [colunas],
      body: linhas,
      startY: 40,
      theme: 'striped',
      headStyles: { fillColor: [10, 98, 161] },
    });

    doc.save(`relatorio_geloaaziz_${buscaCliente || 'todos'}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#599bc5] to-[#141235] p-6 md:p-10 relative font-sans text-white">
      
      {/* MENU LATERAL */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)}></div>
          <div className="relative w-64 bg-white h-full shadow-2xl p-6 flex flex-col text-[#1a365d]">
            <button onClick={() => setIsMenuOpen(false)} className="self-end mb-8">
              <X size={28} />
            </button>
            <nav className="flex flex-col gap-6 font-bold text-lg">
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

      {/* HEADER (Sem o X vermelho, logo no topo esquerdo) */}
      <header className="flex justify-between items-start mb-8">
        <Link to="/">
          <img src={LogoGelo} alt="Logo Gelo Aaziz" className="h-20 md:h-28 drop-shadow-lg object-contain" />
        </Link>
        <Menu className="w-10 h-10 cursor-pointer mt-2" onClick={() => setIsMenuOpen(true)} />
      </header>

      {/* CONTEÚDO PRINCIPAL (Aumentado para max-w-7xl para espalhar mais na tela) */}
      <main className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Título mais para cima */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-light uppercase tracking-wide">
            Bem vindo Administrador<br/>
            <span className="font-bold">Faça seu relatório por aqui.</span>
          </h1>
        </div>

        {/* Inputs de Busca (Aumentados) */}
        <div className="flex flex-col md:flex-row w-full justify-center gap-8 mb-16">
          <div className="bg-[#aef1ef] text-[#1a365d] rounded-xl flex items-center px-6 py-4 w-full md:w-[450px] shadow-md">
            <Search size={24} className="mr-4" />
            <input 
              type="text" 
              placeholder="Digite o nome do cliente" 
              className="bg-transparent w-full outline-none placeholder-[#1a365d]/70 font-medium text-lg"
              value={buscaCliente}
              onChange={(e) => setBuscaCliente(e.target.value)}
            />
          </div>

          <div className="bg-[#aef1ef] text-[#1a365d] rounded-xl flex items-center px-6 py-4 w-full md:w-[450px] shadow-md">
            <Search size={24} className="mr-4" />
            <input 
              type="text" 
              placeholder="Qual mês deseja consultar?" 
              className="bg-transparent w-full outline-none placeholder-[#1a365d]/70 font-medium text-lg"
              value={buscaMes}
              onChange={(e) => setBuscaMes(e.target.value)}
            />
          </div>
        </div>

        {/* Container da Tabela e Botão (Com justify-between para afastar os dois) */}
        <div className="flex flex-col xl:flex-row gap-12 items-start w-full justify-between">
          
          {/* Tabela (Agora ocupa 75% do espaço) */}
          <div className="bg-white text-black w-full xl:w-[75%] rounded-sm overflow-hidden shadow-2xl">
            <div className="bg-[#0a62a1] text-white p-5">
              <h2 className="text-2xl font-bold">Relatório Mensal de Pedidos</h2>
            </div>
            
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#e6f4fc] text-[#1a365d] text-base md:text-lg border-b border-gray-200">
                  <th className="p-5 font-bold border-r border-gray-200">Data</th>
                  <th className="p-5 font-bold border-r border-gray-200">Tipo do gelo</th>
                  <th className="p-5 font-bold border-r border-gray-200">Tamanho do gelo</th>
                  <th className="p-5 font-bold">Quantidade</th>
                </tr>
              </thead>
              <tbody>
                {dadosTabela.map((linha, index) => (
                  <tr key={index} className="border-b border-gray-200 text-base md:text-lg">
                    <td className="p-5 border-r border-gray-200">{linha.data}</td>
                    <td className="p-5 border-r border-gray-200">{linha.tipo}</td>
                    <td className="p-5 border-r border-gray-200">{linha.tamanho}</td>
                    <td className="p-5">{linha.qtd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Área do Botão PDF (Empurrada para a direita, ocupando os 20% restantes) */}
          <div className="flex flex-col items-center w-full xl:w-[20%] pt-2">
            <button 
              onClick={gerarPDF}
              className="bg-[#aef1ef] hover:bg-[#8cdedb] text-[#1a365d] w-full py-5 rounded-xl font-black text-lg tracking-wider transition-colors shadow-lg"
            >
              GERAR PDF
            </button>
            <p className="text-center text-sm md:text-base text-gray-200 mt-6 uppercase tracking-widest leading-relaxed">
              SEU ARQUIVO SERÁ BAIXADO DIRETAMENTE NO SEU DISPOSITIVO.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}