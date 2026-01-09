
import React, { useState } from 'react';
import { Sale, OrderSource } from '../types';
import { Plus, Search, Calendar, Filter, Smartphone, ShoppingCart, MessageSquare, User, Save, X, Trash2 } from 'lucide-react';

interface DailySalesProps {
  sales: Sale[];
  addSale: (sale: Sale) => void;
}

const DailySales: React.FC<DailySalesProps> = ({ sales, addSale }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [quickSale, setQuickSale] = useState({
    amount: '',
    source: 'Balcão' as OrderSource,
    description: ''
  });

  const today = new Date().toLocaleDateString();
  const salesToday = sales.filter(s => new Date(s.timestamp).toLocaleDateString() === today);
  const totalToday = salesToday.reduce((acc, s) => acc + s.total, 0);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(quickSale.amount);
    if (isNaN(amount) || amount <= 0) return;

    const newSale: Sale = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      source: quickSale.source,
      items: [], // Empty items indicates a quick/manual sale
      total: amount,
      cost: amount * 0.4 // Estimated cost
    };

    addSale(newSale);
    setQuickSale({ amount: '', source: 'Balcão', description: '' });
    setModalOpen(false);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Resumo Rápido */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 shadow-2xl border-l-4 border-l-red-600">
          <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Total de Hoje</p>
          <h3 className="text-3xl font-black text-white tracking-tighter">R$ {totalToday.toFixed(2)}</h3>
        </div>
        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 shadow-2xl">
          <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Vendas iFood</p>
          <h3 className="text-xl font-black text-white">R$ {salesToday.filter(s => s.source === 'iFood').reduce((acc, s) => acc + s.total, 0).toFixed(2)}</h3>
        </div>
        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 shadow-2xl">
          <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Vendas Balcão</p>
          <h3 className="text-xl font-black text-white">R$ {salesToday.filter(s => s.source === 'Balcão').reduce((acc, s) => acc + s.total, 0).toFixed(2)}</h3>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-red-600 hover:bg-red-700 text-white rounded-3xl p-6 flex flex-col items-center justify-center gap-2 font-black transition-all shadow-xl shadow-red-900/20 active:scale-95"
        >
          <Plus size={24} />
          <span className="uppercase text-[10px] tracking-widest">Lançamento Rápido</span>
        </button>
      </div>

      {/* Tabela de Vendas */}
      <div className="bg-zinc-950 rounded-3xl border border-zinc-900 shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-zinc-900 flex justify-between items-center bg-zinc-900/20">
          <div>
            <h4 className="text-xl font-black text-white uppercase tracking-tighter">Histórico de Hoje</h4>
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-1">Registros automáticos e manuais</p>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
              <input type="text" placeholder="Filtrar..." className="bg-black border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-red-600" />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-zinc-900/50 border-b border-zinc-900">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Horário</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Origem</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Tipo</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center">Valor Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {salesToday.length > 0 ? salesToday.map(sale => (
                <tr key={sale.id} className="hover:bg-zinc-900/40 transition-colors group">
                  <td className="px-8 py-5 text-[11px] text-zinc-500 font-bold">
                    {new Date(sale.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      {sale.source === 'iFood' && <Smartphone size={14} className="text-red-500" />}
                      {sale.source === 'Balcão' && <User size={14} className="text-zinc-500" />}
                      {sale.source === 'WhatsApp' && <MessageSquare size={14} className="text-emerald-500" />}
                      <span className="text-sm font-black text-white uppercase">{sale.source}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                      sale.items.length > 0 ? 'bg-indigo-600/10 text-indigo-500 border-indigo-900/30' : 'bg-amber-600/10 text-amber-500 border-amber-900/30'
                    }`}>
                      {sale.items.length > 0 ? 'Detalhada' : 'Lançamento Rápido'}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center font-black text-sm text-emerald-500">
                    R$ {sale.total.toFixed(2)}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="px-8 py-16 text-center text-zinc-600 font-bold uppercase text-xs tracking-widest">Aguardando primeira venda do dia...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Lançamento Rápido */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-zinc-950 w-full max-w-md rounded-3xl border border-zinc-800 shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-900/20">
              <h3 className="font-black text-red-600 uppercase tracking-widest">Venda Rápida</h3>
              <button onClick={() => setModalOpen(false)} className="text-zinc-500 hover:text-white"><X size={20}/></button>
            </div>
            <form onSubmit={handleQuickSubmit} className="p-8 space-y-5">
              <p className="text-xs text-zinc-500 leading-relaxed italic border-l-2 border-red-600 pl-4">
                Use esta opção para registrar vendas brutas sem selecionar itens específicos. Ideal para conciliação de caixa.
              </p>
              
              <div>
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Valor da Venda (R$)</label>
                <input 
                  autoFocus
                  required 
                  type="number" 
                  step="0.01" 
                  value={quickSale.amount}
                  onChange={e => setQuickSale({...quickSale, amount: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-3xl font-black text-white focus:ring-2 focus:ring-red-600 outline-none" 
                  placeholder="0,00"
                />
              </div>

              <div>
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Canal de Origem</label>
                <select 
                  value={quickSale.source}
                  onChange={e => setQuickSale({...quickSale, source: e.target.value as OrderSource})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"
                >
                  <option value="Balcão">Balcão</option>
                  <option value="iFood">iFood</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Retirada">Retirada</option>
                </select>
              </div>

              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all mt-4 uppercase text-xs tracking-widest shadow-xl shadow-red-900/30">
                <Save size={18}/> Salvar Venda Rápida
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DailySales;
