
import React, { useState } from 'react';
import { CupSize, ProductOption, OrderSource, Sale, SaleItem, RawMaterial } from '../types';
import { Plus, Minus, ShoppingCart, Trash2, CheckCircle, Smartphone, User, MessageCircle, Truck, IceCream } from 'lucide-react';

interface POSProps {
  addSale: (sale: Sale) => void;
  materials: RawMaterial[];
  flavors: ProductOption[];
  toppings: ProductOption[];
  cupSizes: CupSize[];
}

const POS: React.FC<POSProps> = ({ addSale, materials, flavors, toppings, cupSizes }) => {
  const [currentOrder, setCurrentOrder] = useState<SaleItem[]>([]);
  const [source, setSource] = useState<OrderSource>('Balcão');
  
  const [wizardStep, setWizardStep] = useState<'size' | 'flavors' | 'toppings' | null>(null);
  const [selectedSize, setSelectedSize] = useState<CupSize | null>(null);
  const [selectedFlavors, setSelectedFlavors] = useState<ProductOption[]>([]);
  const [selectedToppings, setSelectedToppings] = useState<ProductOption[]>([]);

  const totalOrderAmount = currentOrder.reduce((acc, item) => acc + item.totalPrice, 0);

  const startNewCup = () => {
    setWizardStep('size');
    setSelectedSize(null);
    setSelectedFlavors([]);
    setSelectedToppings([]);
  };

  const handleSizeSelect = (size: CupSize) => {
    setSelectedSize(size);
    setWizardStep('flavors');
  };

  const addFlavor = (flavor: ProductOption) => {
    if (selectedSize && selectedFlavors.length < selectedSize.maxFlavors) {
      setSelectedFlavors(prev => [...prev, flavor]);
    }
  };

  const removeFlavor = (flavorId: string) => {
    setSelectedFlavors(prev => {
      const index = prev.findLastIndex(f => f.id === flavorId);
      if (index > -1) {
        const next = [...prev];
        next.splice(index, 1);
        return next;
      }
      return prev;
    });
  };

  const addTopping = (topping: ProductOption) => {
    setSelectedToppings(prev => [...prev, topping]);
  };

  const removeTopping = (toppingId: string) => {
    setSelectedToppings(prev => {
      const index = prev.findLastIndex(t => t.id === toppingId);
      if (index > -1) {
        const next = [...prev];
        next.splice(index, 1);
        return next;
      }
      return prev;
    });
  };

  const getItemCount = (list: ProductOption[], id: string) => list.filter(item => item.id === id).length;

  const finishCup = () => {
    if (!selectedSize) return;
    const extrasPrice = selectedToppings.reduce((acc, t) => acc + (t.isPaid ? t.extraPrice : 0), 0);
    const itemTotal = selectedSize.basePrice + extrasPrice;
    const newItem: SaleItem = { cupSize: selectedSize, flavors: selectedFlavors, toppings: selectedToppings, totalPrice: itemTotal };
    setCurrentOrder(prev => [...prev, newItem]);
    setWizardStep(null);
  };

  const handleCompleteSale = () => {
    if (currentOrder.length === 0) return;
    const newSale: Sale = { id: Math.random().toString(36).substr(2, 9), timestamp: new Date(), source, items: currentOrder, total: totalOrderAmount, cost: totalOrderAmount * 0.4 };
    addSale(newSale);
    setCurrentOrder([]);
  };

  return (
    <div className="flex h-full gap-8 animate-fade-in">
      {/* Montagem */}
      <div className="flex-[3] bg-zinc-950 rounded-3xl border border-zinc-900 shadow-2xl flex flex-col overflow-hidden">
        <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
          <h3 className="text-lg font-black text-white uppercase tracking-tighter">FRENTE DE CAIXA</h3>
          <div className="flex gap-2">
            {(['Balcão', 'iFood', 'WhatsApp', 'Retirada'] as OrderSource[]).map(s => (
              <button key={s} onClick={() => setSource(s)} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${source === s ? 'bg-red-600 text-white shadow-lg shadow-red-900/40' : 'bg-zinc-900 text-zinc-500'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto">
          {!wizardStep ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="bg-red-600/10 p-10 rounded-full text-red-600 mb-6 shadow-[0_0_50px_rgba(220,38,38,0.1)]">
                <Plus size={64} />
              </div>
              <h4 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">Novo Item na Venda</h4>
              <button onClick={startNewCup} className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-2xl font-black text-lg shadow-xl transition-all hover:scale-105 active:scale-95">
                MONTAR COPO
              </button>
            </div>
          ) : (
            <div className="space-y-8 animate-fade-in">
              {wizardStep === 'size' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {cupSizes.map(size => (
                    <button key={size.id} onClick={() => handleSizeSelect(size)} className="p-10 bg-zinc-900/50 border-2 border-zinc-800 rounded-3xl hover:border-red-600 hover:shadow-2xl transition-all group text-center">
                      <IceCream className="mx-auto mb-4 text-zinc-700 group-hover:text-red-600" size={56} />
                      <h5 className="text-3xl font-black text-white mb-2">{size.name}</h5>
                      <p className="text-red-500 font-bold mb-4">R$ {size.basePrice.toFixed(2)}</p>
                    </button>
                  ))}
                </div>
              )}

              {wizardStep === 'flavors' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h5 className="text-xl font-black text-white uppercase tracking-tighter">Sabores ({selectedFlavors.length}/{selectedSize?.maxFlavors})</h5>
                      <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Clique para adicionar mais de uma vez</p>
                    </div>
                    <button onClick={() => setWizardStep('toppings')} className="bg-red-600 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-red-900/20 active:scale-95">Avançar Adicionais</button>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {flavors.map(f => {
                      const count = getItemCount(selectedFlavors, f.id);
                      return (
                        <div key={f.id} className="relative group">
                          <button 
                            onClick={() => addFlavor(f)} 
                            className={`w-full p-6 border-2 rounded-2xl transition-all font-black text-sm text-left ${count > 0 ? 'border-red-600 bg-red-600/10 text-white shadow-[inset_0_0_20px_rgba(220,38,38,0.1)]' : 'border-zinc-800 text-zinc-500 hover:border-zinc-700'}`}
                          >
                            {f.name}
                            {count > 0 && <span className="absolute top-2 right-2 bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] shadow-lg animate-fade-in">{count}x</span>}
                          </button>
                          {count > 0 && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); removeFlavor(f.id); }}
                              className="absolute -bottom-2 -left-2 bg-zinc-800 text-white p-1.5 rounded-lg border border-zinc-700 hover:bg-red-600 transition-colors shadow-xl"
                            >
                              <Minus size={14} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {wizardStep === 'toppings' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h5 className="text-xl font-black text-white uppercase tracking-tighter">Adicionais & Toppings</h5>
                      <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Pode repetir o mesmo adicional</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setWizardStep('flavors')} className="bg-zinc-900 text-zinc-400 px-6 py-3 rounded-xl font-bold uppercase text-[10px] tracking-widest">Voltar</button>
                      <button onClick={finishCup} className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-900/20">Finalizar Copo</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {toppings.map(t => {
                      const count = getItemCount(selectedToppings, t.id);
                      return (
                        <div key={t.id} className="relative group">
                          <button 
                            onClick={() => addTopping(t)} 
                            className={`w-full p-6 border-2 rounded-2xl transition-all font-black text-left flex flex-col ${count > 0 ? 'border-emerald-600 bg-emerald-600/10 text-white shadow-[inset_0_0_20px_rgba(16,185,129,0.1)]' : 'border-zinc-800 text-zinc-500 hover:border-zinc-700'}`}
                          >
                            <span className="text-sm">{t.name}</span>
                            <span className="text-[10px] uppercase text-zinc-500 font-black mt-1">{t.isPaid ? `+ R$ ${t.extraPrice.toFixed(2)}` : 'Incluso'}</span>
                            {count > 0 && <span className="absolute top-2 right-2 bg-emerald-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] shadow-lg animate-fade-in">{count}x</span>}
                          </button>
                          {count > 0 && (
                            <button 
                              onClick={(e) => { e.stopPropagation(); removeTopping(t.id); }}
                              className="absolute -bottom-2 -left-2 bg-zinc-800 text-white p-1.5 rounded-lg border border-zinc-700 hover:bg-red-600 transition-colors shadow-xl"
                            >
                              <Minus size={14} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Carrinho */}
      <div className="w-96 flex flex-col gap-6">
        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 shadow-2xl flex flex-col flex-1">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-900">
            <ShoppingCart className="text-red-600" size={24} />
            <h4 className="text-lg font-black text-white uppercase tracking-tighter">Carrinho</h4>
            <span className="ml-auto bg-red-600/20 text-red-500 text-[10px] font-black px-3 py-1 rounded-full uppercase">{currentOrder.length} itens</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3">
            {currentOrder.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center opacity-20">
                <IceCream size={48} className="mb-4" />
                <p className="text-[10px] font-black uppercase tracking-widest">Nenhum item adicionado</p>
              </div>
            ) : (
              currentOrder.map((item, idx) => (
                <div key={idx} className="bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800 relative group animate-fade-in">
                  <button onClick={() => setCurrentOrder(currentOrder.filter((_, i) => i !== idx))} className="absolute top-2 right-2 text-zinc-700 hover:text-red-600 transition-colors"><Trash2 size={16}/></button>
                  <p className="font-black text-white text-sm uppercase tracking-tight">{item.cupSize.name}</p>
                  
                  <div className="mt-2 space-y-1">
                    <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">
                      <span className="text-zinc-400">Sabores:</span> {item.flavors.map(f => f.name).join(', ')}
                    </p>
                    {item.toppings.length > 0 && (
                      <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">
                        <span className="text-zinc-400">Adicionais:</span> {item.toppings.map(t => t.name).join(', ')}
                      </p>
                    )}
                  </div>
                  
                  <p className="text-red-600 font-black text-sm mt-3">R$ {item.totalPrice.toFixed(2)}</p>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-zinc-900 space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Total do Pedido</span>
              <span className="text-3xl font-black text-white">R$ {totalOrderAmount.toFixed(2)}</span>
            </div>
            <button 
              onClick={handleCompleteSale} 
              disabled={currentOrder.length === 0} 
              className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-30 disabled:grayscale text-white font-black py-5 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 uppercase text-xs tracking-widest active:scale-95"
            >
              FECHAR PEDIDO <CheckCircle size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POS;
