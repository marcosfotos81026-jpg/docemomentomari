
import React, { useState } from 'react';
import { Transaction, OrderSource } from '../types';
import { DollarSign, ArrowUpCircle, ArrowDownCircle, Filter, Download, Plus, Smartphone, Wallet, X, Save, Trash2, Edit3, Tag } from 'lucide-react';

interface FinanceProps {
  transactions: Transaction[];
  setTransactions: (t: Transaction[]) => void;
}

const PREDEFINED_EXPENSES = [
  'Água', 'Luz', 'Aluguel', 'Internet / Telefone', 'Marketing (Agência ORYON)', 
  'Insumos / Matéria-Prima', 'Limpeza / Higiene', 'Manutenção Máquinas', 
  'Salários / Pró-labore', 'Impostos / Taxas', 'Embalagens', 'Outros'
];

const Finance: React.FC<FinanceProps> = ({ transactions, setTransactions }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const totalReceivable = transactions.filter(t => t.source === 'iFood' && !t.isPaid).reduce((acc, t) => acc + t.amount, 0);
  const totalInCash = transactions.filter(t => t.source !== 'iFood' && t.type === 'receita').reduce((acc, t) => acc + t.amount, 0);
  const totalOut = transactions.filter(t => t.type === 'despesa').reduce((acc, t) => acc + t.amount, 0);
  
  const handleOpenAddModal = () => {
    setEditingTransaction({ 
      id: Math.random().toString(36).substr(2, 9), 
      date: new Date(), 
      description: '', 
      amount: 0, 
      type: 'despesa', 
      source: 'Geral', 
      isPaid: true 
    });
    setModalOpen(true);
  };

  const handleEdit = (t: Transaction) => {
    setEditingTransaction({ ...t });
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Excluir este lançamento financeiro permanentemente?')) {
      setTransactions(transactions.filter(t => t.id !== id));
    }
  };

  const saveTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTransaction) return;

    if (transactions.find(t => t.id === editingTransaction.id)) {
      setTransactions(transactions.map(t => t.id === editingTransaction.id ? editingTransaction : t));
    } else {
      setTransactions([editingTransaction, ...transactions]);
    }
    setModalOpen(false);
    setEditingTransaction(null);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-950 p-7 rounded-3xl border border-zinc-900 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-emerald-500/10 p-2.5 rounded-xl text-emerald-500">
              <Wallet size={20} />
            </div>
            <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Caixa Físico (Dinheiro/Pix)</h4>
          </div>
          <p className="text-4xl font-black text-white tracking-tighter">R$ {totalInCash.toFixed(2)}</p>
          <div className="mt-4 pt-4 border-t border-zinc-900 flex justify-between items-center text-[10px] text-zinc-500 font-bold uppercase">
            <span>Disponível para uso</span>
            <span className="text-emerald-500">Imediato</span>
          </div>
        </div>

        <div className="bg-zinc-950 p-7 rounded-3xl border border-zinc-900 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)]"></div>
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-red-600/10 p-2.5 rounded-xl text-red-600">
              <Smartphone size={20} />
            </div>
            <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">A Receber (iFood)</h4>
          </div>
          <p className="text-4xl font-black text-white tracking-tighter">R$ {totalReceivable.toFixed(2)}</p>
          <div className="mt-4 pt-4 border-t border-zinc-900 flex justify-between items-center text-[10px] text-zinc-500 font-bold uppercase">
            <span>Aguardando Repasse</span>
            <span className="text-red-500">Ciclo Mensal</span>
          </div>
        </div>

        <div className="bg-zinc-950 p-7 rounded-3xl border border-zinc-900 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-zinc-700 shadow-[0_0_15px_rgba(63,63,70,0.5)]"></div>
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-zinc-800 p-2.5 rounded-xl text-zinc-400">
              <ArrowDownCircle size={20} />
            </div>
            <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Saídas Acumuladas</h4>
          </div>
          <p className="text-4xl font-black text-white tracking-tighter">R$ {totalOut.toFixed(2)}</p>
          <div className="mt-4 pt-4 border-t border-zinc-900 flex justify-between items-center text-[10px] text-zinc-500 font-bold uppercase">
            <span>Custo Operacional</span>
            <span className="text-zinc-400">Mensal</span>
          </div>
        </div>
      </div>

      <div className="bg-zinc-950 rounded-3xl border border-zinc-900 shadow-2xl overflow-hidden flex flex-col">
        <div className="p-8 border-b border-zinc-900 flex flex-col lg:flex-row gap-6 items-center justify-between bg-zinc-900/20">
          <div>
            <h4 className="text-xl font-black text-white uppercase tracking-tighter">Fluxo de Caixa Detalhado</h4>
            <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest mt-1">Gestão de movimentações e lançamentos</p>
          </div>
          <div className="flex gap-3 w-full lg:w-auto">
            <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-zinc-900 text-zinc-400 px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-zinc-800 hover:bg-zinc-800 transition-all">
              <Download size={14} /> Exportar PDF
            </button>
            <button onClick={handleOpenAddModal} className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-red-600 text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-900/20 hover:bg-red-700 transition-all active:scale-95">
              <Plus size={16} /> Lançar Despesa
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-zinc-900/50 border-b border-zinc-900">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Data</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Descrição</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Canal / Origem</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center">Valor</th>
                <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {transactions.length > 0 ? transactions.map(t => (
                <tr key={t.id} className="hover:bg-zinc-900/40 transition-colors group">
                  <td className="px-8 py-5 text-[11px] text-zinc-500 font-bold whitespace-nowrap">{new Date(t.date).toLocaleDateString()}</td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="font-black text-zinc-200 text-sm uppercase tracking-tight">{t.description}</span>
                      <span className={`text-[9px] font-black uppercase tracking-widest mt-0.5 ${t.type === 'receita' ? 'text-emerald-500' : 'text-red-500'}`}>
                        {t.type === 'receita' ? 'Crédito' : 'Débito'}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                      t.source === 'iFood' ? 'bg-red-600/10 text-red-500 border-red-900/30' : 
                      t.source === 'Geral' ? 'bg-zinc-900 text-zinc-500 border-zinc-800' : 
                      'bg-indigo-600/10 text-indigo-500 border-indigo-900/30'
                    }`}>
                      {t.source}
                    </span>
                  </td>
                  <td className={`px-8 py-5 text-center font-black text-sm whitespace-nowrap ${t.type === 'receita' ? 'text-emerald-500' : 'text-red-500'}`}>
                    {t.type === 'receita' ? '+' : '-'} R$ {Math.abs(t.amount).toFixed(2)}
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(t)} className="p-2 bg-zinc-900 text-zinc-500 hover:text-white rounded-lg transition-colors"><Edit3 size={14}/></button>
                      <button onClick={() => handleDelete(t.id)} className="p-2 bg-zinc-900 text-zinc-500 hover:text-red-600 rounded-lg transition-colors"><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-8 py-16 text-center text-zinc-600 font-bold uppercase text-xs tracking-widest">Nenhuma movimentação encontrada</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && editingTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-zinc-950 w-full max-w-lg rounded-3xl border border-zinc-800 shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="bg-red-600/10 p-2 rounded-lg text-red-600">
                  <DollarSign size={20} />
                </div>
                <h3 className="font-black text-white uppercase tracking-widest">Lançamento Financeiro</h3>
              </div>
              <button onClick={() => setModalOpen(false)} className="text-zinc-500 hover:text-white transition-colors"><X size={20}/></button>
            </div>
            <form onSubmit={saveTransaction} className="p-8 space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Tipo de Lançamento</label>
                  <select value={editingTransaction.type} onChange={e => setEditingTransaction({...editingTransaction, type: e.target.value as any, description: ''})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold">
                    <option value="despesa">Despesa (Saída)</option>
                    <option value="receita">Receita (Entrada)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Valor (R$)</label>
                  <input required type="number" step="0.01" value={editingTransaction.amount} onChange={e => setEditingTransaction({...editingTransaction, amount: parseFloat(e.target.value)})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Descrição / Categoria</label>
                {editingTransaction.type === 'despesa' ? (
                  <select required value={editingTransaction.description} onChange={e => setEditingTransaction({...editingTransaction, description: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold">
                    <option value="" disabled>Selecione uma categoria...</option>
                    {PREDEFINED_EXPENSES.map(exp => <option key={exp} value={exp}>{exp}</option>)}
                  </select>
                ) : (
                  <input required type="text" value={editingTransaction.description} onChange={e => setEditingTransaction({...editingTransaction, description: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold" placeholder="Ex: Venda Corporativa Especial"/>
                )}
              </div>

              <div>
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Canal / Origem</label>
                <select value={editingTransaction.source} onChange={e => setEditingTransaction({...editingTransaction, source: e.target.value as any})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold">
                  <option value="Geral">Lançamento Manual (Geral)</option>
                  <option value="Balcão">Balcão</option>
                  <option value="iFood">iFood</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Retirada">Retirada</option>
                </select>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all uppercase text-xs tracking-widest shadow-xl shadow-red-900/30 active:scale-95">
                  <Save size={18}/> Salvar Movimentação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Finance;
