import { X, MessageCircle } from 'lucide-react';
import LogoGelo from '../assets/aaziz.png';

interface ModalPedidoProps {
  isOpen: boolean;
  onClose: () => void;
  dataAgendada: string;
  itensPedido: { nome: string; quantidade: number }[];
  numeroPedido: string;
}

export default function ModalPedido({ isOpen, onClose, dataAgendada, itensPedido, numeroPedido }: ModalPedidoProps) {
  if (!isOpen) return null;

  const handleWhatsApp = () => {
    const resumoTexto = itensPedido.map(item => `${item.quantidade}X ${item.nome}`).join('\n');
    const telefone = "5571999999999"; 
    const mensagem = `Olá, Gelo Aaziz! Gostaria de agendar uma entrega.\n\n*PEDIDO #${numeroPedido}*\n📅 *Data Agendada:* ${dataAgendada}\n\n📦 *Resumo:*\n${resumoTexto}`;
    
    window.open(`https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-[60] p-4">
      <div className="bg-gradient-to-b from-[#1c2e4a] to-[#0a1120] rounded-2xl w-full max-w-md relative border border-blue-900/50 shadow-2xl flex flex-col">
        
        {/* Cabeçalho do Modal */}
        <div className="flex justify-between items-center p-6 pb-2">
          {/* Logo aumentada (h-16 a h-20) com object-contain para não achatar */}
          <img src={LogoGelo} alt="Gelo Aaziz" className="h-16 md:h-20 w-auto object-contain drop-shadow-md" />
          
          <h2 className="text-white text-xl font-bold tracking-wider">MEUS PEDIDOS</h2>
          
          <button onClick={onClose} className="text-red-500 hover:text-red-400 transition-colors">
            <X size={28} strokeWidth={3} />
          </button>
        </div>

        {/* Corpo do Modal - Cartão Interno */}
        <div className="p-6">
          <div className="bg-[#243555] rounded-xl p-6 text-white shadow-inner flex flex-col items-center">
            <h3 className="text-2xl font-bold mb-6">PEDIDO #{numeroPedido}</h3>
            
            <div className="w-full space-y-4 text-lg">
              <div className="flex flex-col">
                <span className="text-gray-300 text-sm">DATA AGENDADA:</span>
                <span className="font-semibold">{dataAgendada}</span>
              </div>
              
              <div className="flex flex-col">
                <span className="text-gray-300 text-sm">RESUMO:</span>
                {itensPedido.length > 0 ? (
                  itensPedido.map((item, index) => (
                    <span key={index} className="font-semibold uppercase">
                      {item.quantidade}X {item.nome}
                    </span>
                  ))
                ) : (
                  <span className="text-red-300 text-sm mt-1">Nenhum item selecionado.</span>
                )}
              </div>
            </div>

            {/* Botão do WhatsApp (espaçamento ajustado para mt-8) */}
            <button 
              onClick={handleWhatsApp}
              disabled={itensPedido.length === 0}
              className="mt-8 bg-[#0a2e1d] hover:bg-[#0f422a] disabled:opacity-50 disabled:cursor-not-allowed text-white w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle size={20} className="text-green-400" /> 
              IR PARA O WHATSAPP
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}