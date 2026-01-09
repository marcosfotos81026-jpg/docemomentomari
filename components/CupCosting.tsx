
import React, { useState, useMemo } from 'react';
import { RawMaterial, CupSize, ProductOption, Recipe } from '../types';
import { 
  Plus, 
  Trash2, 
  Save, 
  IceCream, 
  Scale, 
  History,
  ClipboardList,
  Search,
  AlertCircle,
  TrendingUp,
  Package,
  Layers
} from 'lucide-react';

interface CupCostingProps {
  materials: RawMaterial[];
  cupSizes: CupSize[];
  flavors: ProductOption[];
  toppings: ProductOption[];
  recipes: Recipe[];
  setRecipes: (recipes: Recipe[]) => void;
}

const CupCosting: React.FC<CupCostingProps> = ({ materials, cupSizes, flavors, toppings, recipes, setRecipes }) => {
  const [recipeName, setRecipeName] = useState('');
  const [selectedSize, setSelectedSize] = useState<CupSize | null>(null);
  const [selectedItems, setSelectedItems] = useState<RawMaterial[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [markup, setMarkup] = useState(3); // Sugestão de markup de 3x por padrão

  // Filtra materiais para a busca
  const filteredMaterials = materials.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calcula custo total baseado nos materiais selecionados
  const currentTotalCost = useMemo(() => {
    return selectedItems.reduce((acc, item) => {
      // Aqui assumimos uma gramagem padrão para cálculo de custo caso seja sorvete (0.15L) ou adicional (0.03kg)
      // Em uma versão futura, poderíamos deixar o usuário editar a gramagem de cada item no copo
      const qty = item.unit === 'L' ? 0.10 : item.unit === 'kg' ? 0.03 : 1;
      return acc + (item.costPerUnit * qty);
    }, 0);
  }, [selectedItems]);

  const toggleMaterial = (mat: RawMaterial) => {
    if (selectedItems.find(i => i.id === mat.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== mat.id));
    } else {
      // Verifica limite de sabores se for sorvete (L)
      const flavorsCount = selectedItems.filter(i => i.unit === 'L').length;
      if (mat.unit === 'L' && flavorsCount >= 3) {
        alert("Limite de 3 sabores por copo atingido!");
        return;
      }
      setSelectedItems([...selectedItems, mat]);
    }
  };

  const handleSaveRecipe = () => {
    if (!recipeName || !selectedSize) return;

    const newRecipe: Recipe = {
      id: Math.random().toString(36).substr(2, 9),
      name: `${selectedSize.name} - ${recipeName}`,
      cupSizeId: selectedSize.id,
      packagingCost: 0,
      selectedOptions: [], // Simplificado para o histórico
      totalProductionCost: currentTotalCost,
      suggestedSalePrice: currentTotalCost * markup,
      timestamp: new Date()
    };

    setRecipes([newRecipe, ...recipes]);
    setRecipeName('');
    setSelectedItems([]);
    setSelectedSize(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in pb-20">
      
      {/* SELEÇÃO E MONTAGEM (ESQUERDA) */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-zinc-950 p-8 rounded-[2.5rem] border border-zinc-900 shadow-2xl">
          <h3 className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-8 flex items-center gap-2">
            <Scale size={14} /> Laboratório de Custos Personalizados
          </h3>

          <div className="space-y-8">
            {/* Nome e Tamanho */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3">Nome da Combinação</label>
                <input 
                  type="text" 
                  value={recipeName}
                  onChange={(e) => setRecipeName(e.target.value)}
                  placeholder="Ex: Supremo de Chocolate"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-4 text-white font-bold outline-none focus:ring-2 focus:ring-red-600 transition-all"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3">Tamanho do Copo</label>
                <div className="grid grid-cols-4 gap-2">
                  {cupSizes.map(size => (
                    <button 
                      key={size.id}
                      onClick={() => setSelectedSize(size)}
                      className={`py-4 rounded-xl text-[10px] font-black uppercase transition-all border-2 ${selectedSize?.id === size.id ? 'border-red-600 bg-red-600/10 text-white' : 'border-zinc-900 bg-zinc-900/40 text-zinc-500'}`}
                    >
                      {size.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Busca de Ingredientes do Estoque */}
            <div className="pt-4">
              <div className="flex justify-between items-end mb-4">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                  <Package size={12} /> Adicionar Itens do Estoque
                </label>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={14} />
                  <input 
                    type="text"
                    placeholder="Buscar ingrediente..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-[10px] font-bold text-white outline-none focus:border-red-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredMaterials.map(mat => {
                  const isSelected = selectedItems.find(i => i.id === mat.id);
                  const isFlavor = mat.unit === 'L';
                  return (
                    <button
                      key={mat.id}
                      onClick={() => toggleMaterial(mat)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all relative overflow-hidden group ${
                        isSelected 
                        ? 'border-emerald-600 bg-emerald-600/5' 
                        : 'border-zinc-900 bg-zinc-900/20 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-[11px] font-black text-zinc-200 truncate pr-4">{mat.name}</p>
                        {isFlavor && <IceCream size={10} className="text-red-500" />}
                      </div>
                      <p className="text-[9px] font-bold text-zinc-500 uppercase">
                        Custo: <span className="text-emerald-500">R$ {(mat.costPerUnit * (mat.unit === 'L' ? 0.10 : 0.03)).toFixed(2)}</span>
                      </p>
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="text-[9px] text-zinc-600 mt-4 font-bold uppercase italic flex items-center gap-2">
                <AlertCircle size={10} /> 
                Sorvetes (L) limitados a 3 por copo. Toppings sugeridos: 3 grátis.
              </p>
            </div>
          </div>
        </div>

        {/* Resumo da Montagem Atual */}
        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900">
           <h4 className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-4">Itens Selecionados no Copo</h4>
           <div className="flex flex-wrap gap-2">
              {selectedItems.length === 0 ? (
                <span className="text-[10px] text-zinc-700 font-bold uppercase italic">Nenhum ingrediente adicionado ainda...</span>
              ) : (
                selectedItems.map(item => (
                  <div key={item.id} className="bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-lg flex items-center gap-2">
                    <span className="text-[10px] font-bold text-zinc-300">{item.name}</span>
                    <button onClick={() => toggleMaterial(item)} className="text-red-500 hover:text-red-400"><Trash2 size={10}/></button>
                  </div>
                ))
              )}
           </div>
        </div>
      </div>

      {/* RESULTADO E HISTÓRICO (DIREITA) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* CARD DE RESULTADO FINANCEIRO */}
        <div className="bg-zinc-950 p-8 rounded-[2.5rem] border border-zinc-900 shadow-2xl relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 bg-red-600/5 w-40 h-40 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Layers size={12} className="text-red-600" /> Custo de Produção Real
            </h4>
            
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-5xl font-black text-white tracking-tighter">R$ {currentTotalCost.toFixed(2)}</span>
            </div>
            
            <div className="mt-8 space-y-6">
               <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Simular Venda (Markup {markup}x)</label>
                    <span className="text-[10px] font-black text-white">{markup}x</span>
                  </div>
                  <input 
                    type="range" min="1.5" max="5" step="0.1" 
                    value={markup} 
                    onChange={(e) => setMarkup(parseFloat(e.target.value))}
                    className="w-full accent-red-600 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                  />
               </div>

               <div className="bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800">
                  <p className="text-[9px] font-black text-zinc-500 uppercase mb-1">Preço Sugerido de Venda:</p>
                  <p className="text-2xl font-black text-emerald-500">R$ {(currentTotalCost * markup).toFixed(2)}</p>
                  <p className="text-[9px] text-zinc-600 mt-2 font-bold uppercase">
                    Lucro Bruto: R$ {((currentTotalCost * markup) - currentTotalCost).toFixed(2)}
                  </p>
               </div>
            </div>

            <button 
              onClick={handleSaveRecipe}
              disabled={!recipeName || !selectedSize || selectedItems.length === 0}
              className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-20 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all uppercase text-xs tracking-widest shadow-xl shadow-red-900/30 mt-8"
            >
              <Save size={18} /> Salvar Ficha Técnica
            </button>
          </div>
        </div>

        {/* HISTÓRICO DE FICHAS TÉCNICAS */}
        <div className="bg-zinc-950 p-6 rounded-[2.5rem] border border-zinc-900 shadow-2xl">
          <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-6 flex items-center gap-2">
            <History size={14} /> Fichas Técnicas Salvas
          </h4>
          
          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
            {recipes.length === 0 ? (
              <div className="text-center py-12 opacity-10">
                <ClipboardList size={40} className="mx-auto mb-2" />
                <p className="text-[9px] font-black uppercase">Vazio</p>
              </div>
            ) : (
              recipes.map(recipe => (
                <div key={recipe.id} className="bg-zinc-900/30 border border-zinc-800 p-4 rounded-2xl group hover:border-red-600/30 transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-[11px] font-black text-zinc-200 uppercase leading-tight pr-4">{recipe.name}</p>
                    <button onClick={() => setRecipes(recipes.filter(r => r.id !== recipe.id))} className="text-zinc-700 hover:text-red-500 transition-colors"><Trash2 size={12} /></button>
                  </div>
                  <div className="flex justify-between items-end mt-4">
                    <div>
                      <p className="text-[8px] text-zinc-600 font-black uppercase">{new Date(recipe.timestamp).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[8px] text-zinc-600 font-black uppercase tracking-widest">Custo:</p>
                      <p className="text-sm font-black text-emerald-500 tracking-tighter">R$ {recipe.totalProductionCost.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CupCosting;
