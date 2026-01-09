
import React, { useState } from 'react';
import { RawMaterial, CupSize, ProductOption } from '../types';
import { Layers, Plus, Link, Trash2, Edit3, Settings2, X, Save, IceCream, Star, Tag, CheckCircle } from 'lucide-react';

interface EngineeringProps {
  materials: RawMaterial[];
  setMaterials: (m: RawMaterial[]) => void;
  flavors: ProductOption[];
  setFlavors: (f: ProductOption[]) => void;
  toppings: ProductOption[];
  setToppings: (t: ProductOption[]) => void;
  cupSizes: CupSize[];
  setCupSizes: (c: CupSize[]) => void;
}

const ProductEngineering: React.FC<EngineeringProps> = ({ 
  materials, setMaterials, 
  flavors, setFlavors, 
  toppings, setToppings,
  cupSizes, setCupSizes
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'materials' | 'sizes' | 'options'>('materials');
  const [modalType, setModalType] = useState<'material' | 'size' | 'option' | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);

  // --- Handlers Materiais ---
  const handleEditMaterial = (m: RawMaterial) => {
    setEditingItem({ ...m });
    setModalType('material');
  };
  const handleDeleteMaterial = (id: string) => {
    if (window.confirm('Excluir este insumo base?')) setMaterials(materials.filter(m => m.id !== id));
  };
  const handleAddMaterial = () => {
    setEditingItem({ id: Math.random().toString(36).substr(2, 9), name: '', unit: 'kg', costPerUnit: 0, currentStock: 0, minStock: 0 });
    setModalType('material');
  };

  // --- Handlers Tamanhos ---
  const handleEditSize = (s: CupSize) => {
    setEditingItem({ ...s });
    setModalType('size');
  };
  const handleDeleteSize = (id: string) => {
    if (window.confirm('Excluir este tamanho de produto?')) setCupSizes(cupSizes.filter(s => s.id !== id));
  };
  const handleAddSize = () => {
    setEditingItem({ id: Math.random().toString(36).substr(2, 9), name: '', basePrice: 0, maxFlavors: 2, maxFreeToppings: 3 });
    setModalType('size');
  };

  // --- Handlers Ficha Técnica (Opções) ---
  const handleEditOption = (o: ProductOption) => {
    setEditingItem({ ...o });
    setModalType('option');
  };
  const handleDeleteOption = (id: string, category: 'Sabor' | 'Adicional') => {
    if (window.confirm(`Excluir este ${category.toLowerCase()}?`)) {
      if (category === 'Sabor') setFlavors(flavors.filter(f => f.id !== id));
      else setToppings(toppings.filter(t => t.id !== id));
    }
  };
  const handleAddOption = (category: 'Sabor' | 'Adicional') => {
    setEditingItem({ 
      id: Math.random().toString(36).substr(2, 9), 
      name: '', 
      category, 
      isPaid: category === 'Adicional', 
      extraPrice: 0, 
      rawMaterialId: '', 
      qtyToDeduct: 0 
    });
    setModalType('option');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalType === 'material') {
      if (materials.find(m => m.id === editingItem.id)) setMaterials(materials.map(m => m.id === editingItem.id ? editingItem : m));
      else setMaterials([editingItem, ...materials]);
    } else if (modalType === 'size') {
      if (cupSizes.find(s => s.id === editingItem.id)) setCupSizes(cupSizes.map(s => s.id === editingItem.id ? editingItem : s));
      else setCupSizes([...cupSizes, editingItem]);
    } else if (modalType === 'option') {
      if (editingItem.category === 'Sabor') {
        if (flavors.find(f => f.id === editingItem.id)) setFlavors(flavors.map(f => f.id === editingItem.id ? editingItem : f));
        else setFlavors([...flavors, editingItem]);
      } else {
        if (toppings.find(t => t.id === editingItem.id)) setToppings(toppings.map(t => t.id === editingItem.id ? editingItem : t));
        else setToppings([...toppings, editingItem]);
      }
    }
    setModalType(null);
    setEditingItem(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex gap-1 bg-zinc-950 p-1 rounded-2xl border border-zinc-900 w-fit">
        <button onClick={() => setActiveSubTab('materials')} className={`px-6 py-2.5 font-black text-[10px] uppercase tracking-widest rounded-xl transition-all ${activeSubTab === 'materials' ? 'bg-red-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>Estoque Base</button>
        <button onClick={() => setActiveSubTab('sizes')} className={`px-6 py-2.5 font-black text-[10px] uppercase tracking-widest rounded-xl transition-all ${activeSubTab === 'sizes' ? 'bg-red-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>Tamanhos (Cups)</button>
        <button onClick={() => setActiveSubTab('options')} className={`px-6 py-2.5 font-black text-[10px] uppercase tracking-widest rounded-xl transition-all ${activeSubTab === 'options' ? 'bg-red-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>Ficha Técnica</button>
      </div>

      {activeSubTab === 'materials' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-black text-white uppercase tracking-widest">Matéria-Prima & Insumos Gerais</h4>
            <button onClick={handleAddMaterial} className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg shadow-red-900/20">
              <Plus size={14} /> Novo Insumo
            </button>
          </div>
          <div className="bg-zinc-950 rounded-3xl border border-zinc-900 overflow-hidden shadow-2xl">
            <table className="w-full text-left">
              <thead className="bg-zinc-900/50 border-b border-zinc-800">
                <tr>
                  <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Insumo</th>
                  <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest">Unidade</th>
                  <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-center">Custo Unit.</th>
                  <th className="px-8 py-5 text-[10px] font-black text-zinc-500 uppercase tracking-widest text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {materials.map(m => (
                  <tr key={m.id} className="hover:bg-zinc-900/40 transition-colors group">
                    <td className="px-8 py-4 font-bold text-zinc-200">{m.name}</td>
                    <td className="px-8 py-4 text-zinc-500 font-bold uppercase text-[10px]">{m.unit}</td>
                    <td className="px-8 py-4 text-emerald-500 font-black text-center">R$ {m.costPerUnit.toFixed(2)}</td>
                    <td className="px-8 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleEditMaterial(m)} className="p-2 text-zinc-500 hover:text-white transition-colors"><Edit3 size={16}/></button>
                        <button onClick={() => handleDeleteMaterial(m.id)} className="p-2 text-zinc-500 hover:text-red-600 transition-colors"><Trash2 size={16}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeSubTab === 'sizes' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-black text-white uppercase tracking-widest">Tamanhos Disponíveis para Venda</h4>
            <button onClick={handleAddSize} className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-red-900/20">
              <Plus size={14} /> Novo Tamanho
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cupSizes.map(size => (
              <div key={size.id} className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 relative group transition-all hover:border-red-600/50">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-red-600 shadow-[2px_0_15px_rgba(220,38,38,0.3)]"></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-red-600/10 p-2 rounded-xl text-red-600">
                    <IceCream size={24} />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEditSize(size)} className="p-2 bg-zinc-900 text-zinc-500 hover:text-white rounded-lg"><Edit3 size={16}/></button>
                    <button onClick={() => handleDeleteSize(size.id)} className="p-2 bg-zinc-900 text-zinc-500 hover:text-red-600 rounded-lg"><Trash2 size={16}/></button>
                  </div>
                </div>
                <h5 className="text-2xl font-black text-white mb-4 tracking-tighter uppercase">{size.name}</h5>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-zinc-900 text-[11px] uppercase font-black tracking-widest">
                    <span className="text-zinc-500">Preço Base</span>
                    <span className="text-emerald-500">R$ {size.basePrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-zinc-900 text-[11px] uppercase font-black tracking-widest">
                    <span className="text-zinc-500">Máx. Sabores</span>
                    <span className="text-red-500">{size.maxFlavors} unid.</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-zinc-900 text-[11px] uppercase font-black tracking-widest">
                    <span className="text-zinc-500">Extras Grátis</span>
                    <span className="text-red-500">{size.maxFreeToppings} unid.</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'options' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* SABORES */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                  <Star size={16} className="text-amber-500" /> Sabores da Base
                </h4>
                <button onClick={() => handleAddOption('Sabor')} className="bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white px-4 py-2 rounded-xl font-black text-[9px] uppercase tracking-widest flex items-center gap-2 transition-all">
                  <Plus size={12} /> Novo Sabor
                </button>
              </div>
              <div className="bg-zinc-950 rounded-3xl border border-zinc-900 overflow-hidden shadow-2xl">
                <table className="w-full text-left">
                  <thead className="bg-zinc-900/50 border-b border-zinc-800">
                    <tr>
                      <th className="px-6 py-4 text-[9px] font-black text-zinc-500 uppercase tracking-widest">Sabor</th>
                      <th className="px-6 py-4 text-[9px] font-black text-zinc-500 uppercase tracking-widest">Estoque</th>
                      <th className="px-6 py-4 text-[9px] font-black text-zinc-500 uppercase tracking-widest text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900">
                    {flavors.map(f => (
                      <tr key={f.id} className="hover:bg-zinc-900/40 transition-colors group">
                        <td className="px-6 py-4">
                          <span className="font-bold text-zinc-200 text-sm">{f.name}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[10px] text-zinc-500 font-bold uppercase truncate max-w-[100px] inline-block">
                            {materials.find(m => m.id === f.rawMaterialId)?.name || 'N/A'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleEditOption(f)} className="text-zinc-600 hover:text-white"><Edit3 size={14}/></button>
                            <button onClick={() => handleDeleteOption(f.id, 'Sabor')} className="text-zinc-600 hover:text-red-600"><Trash2 size={14}/></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ADICIONAIS */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                  <Tag size={16} className="text-red-500" /> Adicionais & Toppings
                </h4>
                <button onClick={() => handleAddOption('Adicional')} className="bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white px-4 py-2 rounded-xl font-black text-[9px] uppercase tracking-widest flex items-center gap-2 transition-all">
                  <Plus size={12} /> Novo Adicional
                </button>
              </div>
              <div className="bg-zinc-950 rounded-3xl border border-zinc-900 overflow-hidden shadow-2xl">
                <table className="w-full text-left">
                  <thead className="bg-zinc-900/50 border-b border-zinc-800">
                    <tr>
                      <th className="px-6 py-4 text-[9px] font-black text-zinc-500 uppercase tracking-widest">Item</th>
                      <th className="px-6 py-4 text-[9px] font-black text-zinc-500 uppercase tracking-widest">Extra</th>
                      <th className="px-6 py-4 text-[9px] font-black text-zinc-500 uppercase tracking-widest text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900">
                    {toppings.map(t => (
                      <tr key={t.id} className="hover:bg-zinc-900/40 transition-colors group">
                        <td className="px-6 py-4">
                          <span className="font-bold text-zinc-200 text-sm">{t.name}</span>
                        </td>
                        <td className="px-6 py-4 font-black text-emerald-500 text-xs">
                          {t.isPaid ? `R$ ${t.extraPrice.toFixed(2)}` : 'Incluso'}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleEditOption(t)} className="text-zinc-600 hover:text-white"><Edit3 size={14}/></button>
                            <button onClick={() => handleDeleteOption(t.id, 'Adicional')} className="text-zinc-600 hover:text-red-600"><Trash2 size={14}/></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL UNIFICADO CRUD ENGENHARIA */}
      {modalType && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-zinc-950 w-full max-w-lg rounded-3xl border border-zinc-800 shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-900/20">
              <h3 className="font-black text-red-600 uppercase tracking-widest text-xs">
                {modalType === 'material' ? 'Configurar Insumo Base' : modalType === 'size' ? 'Configurar Tamanho de Copo' : 'Configurar Ficha Técnica'}
              </h3>
              <button onClick={() => setModalType(null)} className="text-zinc-500 hover:text-white transition-colors"><X size={20}/></button>
            </div>
            <form onSubmit={handleSave} className="p-8 space-y-5">
              
              {/* Campos para Materiais */}
              {modalType === 'material' && (
                <>
                  <div>
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Nome do Insumo</label>
                    <input required type="text" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Unidade</label>
                      <select value={editingItem.unit} onChange={e => setEditingItem({...editingItem, unit: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold">
                        <option value="kg">kg</option><option value="L">L</option><option value="un">un</option><option value="g">g</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Custo Unit. (R$)</label>
                      <input required type="number" step="0.01" value={editingItem.costPerUnit} onChange={e => setEditingItem({...editingItem, costPerUnit: parseFloat(e.target.value)})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                    </div>
                  </div>
                </>
              )}

              {/* Campos para Tamanhos */}
              {modalType === 'size' && (
                <>
                  <div>
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Nome do Tamanho (ex: 500ml)</label>
                    <input required type="text" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Preço Base de Venda (R$)</label>
                    <input required type="number" step="0.01" value={editingItem.basePrice} onChange={e => setEditingItem({...editingItem, basePrice: parseFloat(e.target.value)})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Máx. Sabores</label>
                      <input required type="number" value={editingItem.maxFlavors} onChange={e => setEditingItem({...editingItem, maxFlavors: parseInt(e.target.value)})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Máx. Adic. Grátis</label>
                      <input required type="number" value={editingItem.maxFreeToppings} onChange={e => setEditingItem({...editingItem, maxFreeToppings: parseInt(e.target.value)})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                    </div>
                  </div>
                </>
              )}

              {/* Campos para Opções de Ficha Técnica */}
              {modalType === 'option' && (
                <>
                  <div>
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Nome do Item</label>
                    <input required type="text" value={editingItem.name} onChange={e => setEditingItem({...editingItem, name: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Insumo Base p/ Baixa Automática</label>
                    <select value={editingItem.rawMaterialId} onChange={e => setEditingItem({...editingItem, rawMaterialId: e.target.value})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold">
                      <option value="">Nenhum (Somente visual)</option>
                      {materials.map(m => <option key={m.id} value={m.id}>{m.name} ({m.unit})</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Qtd. p/ Baixa por Venda</label>
                      <input required type="number" step="0.001" value={editingItem.qtyToDeduct} onChange={e => setEditingItem({...editingItem, qtyToDeduct: parseFloat(e.target.value)})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Preço Adicional (R$)</label>
                      <input required type="number" step="0.01" value={editingItem.extraPrice} onChange={e => setEditingItem({...editingItem, extraPrice: parseFloat(e.target.value), isPaid: parseFloat(e.target.value) > 0})} className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:ring-2 focus:ring-red-600 outline-none font-bold"/>
                    </div>
                  </div>
                </>
              )}

              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all mt-4 uppercase text-xs tracking-widest shadow-xl shadow-red-900/30">
                <Save size={18}/> Salvar Alterações
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductEngineering;
