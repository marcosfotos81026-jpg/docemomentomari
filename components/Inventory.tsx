
import React, { useState } from 'react';
import { RawMaterial } from '../types';
import { Search, AlertTriangle, Plus, ArrowUp, ArrowDown, History, Edit3, Trash2, X, Save } from 'lucide-react';

interface InventoryProps {
  materials: RawMaterial[];
  setMaterials: (m: RawMaterial[]) => void;
}

const Inventory: React.FC<InventoryProps> = ({ materials, setMaterials }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RawMaterial | null>(null);

  const filtered = materials.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleUpdateStock = (id: string, amount: number) => {
    setMaterials(materials.map(m => m.id === id ? { ...m, currentStock: Math.max(0, m.currentStock + amount) } : m));
  };

  const handleOpenAddModal = () => {
    setEditingItem({ id: Math.random().toString(36).substr(2, 9), name: '', unit: 'kg', costPerUnit: 0, currentStock: 0, minStock: 0 });
    setModalOpen(true);
  };

  const handleEdit = (item: RawMaterial) => {
    setEditingItem({ ...item });
    setModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este insumo?')) {
      setMaterials(materials.filter(m => m.id !== id));
    }
  };

  const saveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    if (materials.find(m => m.id === editingItem.id)) {
      setMaterials(materials.map(m => m.id === editingItem.id ? editingItem : m));
    } else {
      setMaterials([editingItem, ...materials]);
    }
    setModalOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
          <input 
            type="text" 
            placeholder="Pesquisar no estoque..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-950 pl-12 pr-4 py-3.5 rounded-2xl border border-zinc-900 focus:ring-2 focus:ring-red-600 outline-none text-sm transition-all"
          />
        </div>
        <div className="flex gap-2 w-full lg:w-auto">
          <button onClick={handleOpenAddModal} className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-red-600 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-red-900/20 hover:bg-red-700 transition-all active:scale-95">
            <Plus size={18} /> Novo Insumo
          </button>
          <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-zinc-900 text-zinc-400 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest border border-zinc-800 hover:bg-zinc-800 transition-all">
            <History size={18} /> Histórico
          </button>
        </div>
      </div>

      <div className="bg-zinc-950 rounded-3xl border border-zinc-900 shadow-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-zinc-900/30 border-b border-zinc-900">
            <tr>
              <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Insumo</th>
              <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center">Disponível</th>
              <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center">Nível Crítico</th>
              <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center">Custo Unit.</th>
              <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-right">Controle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-900">
            {filtered.map(item => {
              const isLow = item.currentStock <= item.minStock;
              return (
                <tr key={item.id} className="hover:bg-zinc-900/40 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="font-black text-zinc-100 text-sm">{item.name}</span>
                      <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-tighter">Categoria: Insumo Geral</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <div className="flex flex-col items-center">
                      <span className={`text-lg font-black ${isLow ? 'text-red-500' : 'text-zinc-200'}`}>
                        {item.currentStock.toFixed(2)} <span className="text-xs text-zinc-500">{item.unit}</span>
                      </span>
                      {isLow && <span className="text-[9px] text-red-600 font-black uppercase tracking-widest mt-1">Repor Agora</span>}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center text-zinc-500 font-bold text-sm">
                    {item.minStock} {item.unit}
                  </td>
                  <td className="px-8 py-6 text-center text-emerald-500 font-black text-sm">
                    R$ {item.costPerUnit.toFixed(2)}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center justify-end gap-3">
                      <div className="flex bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
                        <button onClick={() => handleUpdateStock(item.id, 1)} className="p-2 hover:bg-emerald-600/20 text-emerald-500 transition-colors border-r border-zinc-800"><ArrowUp size={14} /></button>
                        <button onClick={() => handleUpdateStock(item.id, -1)} className="p-2 hover:bg-red-600/20 text-red-500 transition-colors"><ArrowDown size={14} /></button>
                      </div>
                      <button onClick={() => handleEdit(item)} className="p-2 text-zinc-500 hover:text-white transition-colors"><Edit3 size={16} /></button>
                      <button onClick={() => handleDelete(item.id)} className="p-2 text-zinc-500 hover:text-red-600 transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-zinc-950 w-full max-w-lg rounded-3xl border border-zinc-800 shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-900/20">
              <h3 className="font-black text-red-600 uppercase tracking-widest">Configurar Insumo</h3>
              <button onClick={() => setModalOpen(false)} className="text-zinc-500 hover:text-white transition-colors"><X size={20}/></button>
            </div>
            <form onSubmit={saveItem} className="p-8 space-y-5">
              <div>
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Nome do Insumo</label>
                <input required type="text" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold" placeholder="Ex: Chocolate Callebaut"/>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Unidade</label>
                  <select value={editingItem.unit} onChange={e => setEditingItem({...editingItem, unit: e.target.value as any})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold">
                    <option value="kg">Quilos (kg)</option>
                    <option value="L">Litros (L)</option>
                    <option value="un">Unidades (un)</option>
                    <option value="g">Gramas (g)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Custo Unit. (R$)</label>
                  <input required type="number" step="0.01" value={editingItem.costPerUnit} onChange={e => setEditingItem({...editingItem, costPerUnit: parseFloat(e.target.value)})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Estoque Atual</label>
                  <input required type="number" step="0.01" value={editingItem.currentStock} onChange={e => setEditingItem({...editingItem, currentStock: parseFloat(e.target.value)})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                </div>
                <div>
                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Alerta Mínimo</label>
                  <input required type="number" step="0.01" value={editingItem.minStock} onChange={e => setEditingItem({...editingItem, minStock: parseFloat(e.target.value)})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold text-red-500"/>
                </div>
              </div>
              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all mt-4 uppercase text-xs tracking-widest shadow-xl shadow-red-900/30 active:scale-95">
                <Save size={18}/> Salvar no Inventário
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
