import { X, ClipboardList, BarChart3, LogOut, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MenuLateral({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Fundo escurecido */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      
      {/* Gaveta do menu */}
      <div className="relative w-64 bg-white h-full shadow-2xl p-6 flex flex-col">
        <button onClick={onClose} className="self-end mb-8"><X size={24} /></button>
        
        <nav className="flex flex-col gap-6 text-[#1a365d] font-bold">
          <Link to="/" className="flex items-center gap-3"><Home /> Início</Link>
          <Link to="/pedido" className="flex items-center gap-3"><ClipboardList /> Novos Pedidos</Link>
          <Link to="/relatorios" className="flex items-center gap-3"><BarChart3 /> Relatórios</Link>
          <hr />
          <Link to="/login" className="flex items-center gap-3 text-red-600"><LogOut /> Sair</Link>
        </nav>
      </div>
    </div>
  );
}