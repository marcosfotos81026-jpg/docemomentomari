
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Calculator, 
  ShoppingCart, 
  Package, 
  DollarSign, 
  BarChart3,
  IceCream,
  Menu,
  X,
  Plus,
  MessageSquare,
  CalendarDays,
  FlaskConical,
  ClipboardList
} from 'lucide-react';
import ProductEngineering from './components/ProductEngineering';
import PricingCalculator from './components/PricingCalculator';
import CupCosting from './components/CupCosting';
import POS from './components/POS';
import Inventory from './components/Inventory';
import Finance from './components/Finance';
import Dashboard from './components/Dashboard';
import DailySales from './components/DailySales';
import { RawMaterial, Sale, Transaction, PricingConfig, ProductOption, CupSize, Recipe } from './types';
import { INITIAL_RAW_MATERIALS, DEFAULT_PRICING, FLAVORS, TOPPINGS, CUP_SIZES } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const [materials, setMaterials] = useState<RawMaterial[]>(() => {
    const saved = localStorage.getItem('gelato_materials');
    return saved ? JSON.parse(saved) : INITIAL_RAW_MATERIALS;
  });
  const [sales, setSales] = useState<Sale[]>(() => {
    const saved = localStorage.getItem('gelato_sales');
    return saved ? JSON.parse(saved) : [];
  });
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('gelato_transactions');
    return saved ? JSON.parse(saved) : [];
  });
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('gelato_recipes');
    return saved ? JSON.parse(saved) : [];
  });
  const [pricingConfig, setPricingConfig] = useState<PricingConfig>(DEFAULT_PRICING);
  const [flavors, setFlavors] = useState<ProductOption[]>(FLAVORS);
  const [toppings, setToppings] = useState<ProductOption[]>(TOPPINGS);
  const [cupSizes, setCupSizes] = useState<CupSize[]>(CUP_SIZES);

  useEffect(() => {
    localStorage.setItem('gelato_sales', JSON.stringify(sales));
    localStorage.setItem('gelato_transactions', JSON.stringify(transactions));
    localStorage.setItem('gelato_materials', JSON.stringify(materials));
    localStorage.setItem('gelato_recipes', JSON.stringify(recipes));
  }, [sales, transactions, materials, recipes]);

  const addSale = (sale: Sale) => {
    setSales(prev => [sale, ...prev]);
    
    const transaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date(),
      description: `Venda ${sale.source} - ${sale.items.length > 0 ? sale.items.length + ' item(s)' : 'Lançamento Rápido'}`,
      amount: sale.total,
      type: 'receita',
      source: sale.source,
      isPaid: sale.source !== 'iFood'
    };
    setTransactions(prev => [transaction, ...prev]);

    if (sale.items.length > 0) {
      setMaterials(prev => prev.map(mat => {
        let totalToDeduct = 0;
        sale.items.forEach(item => {
          item.flavors.forEach(f => { if(f.rawMaterialId === mat.id) totalToDeduct += f.qtyToDeduct; });
          item.toppings.forEach(t => { if(t.rawMaterialId === mat.id) totalToDeduct += t.qtyToDeduct; });
        });
        return { ...mat, currentStock: Math.max(0, mat.currentStock - totalToDeduct) };
      }));
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pos', label: 'Frente de Caixa', icon: ShoppingCart },
    { id: 'dailySales', label: 'Vendas do Dia', icon: CalendarDays },
    { id: 'cupCosting', label: 'Custo de Produção', icon: FlaskConical },
    { id: 'pricing', label: 'Precificação iFood', icon: Calculator },
    { id: 'inventory', label: 'Estoque', icon: Package },
    { id: 'finance', label: 'Financeiro', icon: DollarSign },
    { id: 'engineering', label: 'Engenharia', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard sales={sales} materials={materials} transactions={transactions} />;
      case 'pos': return <POS addSale={addSale} materials={materials} flavors={flavors} toppings={toppings} cupSizes={cupSizes} />;
      case 'dailySales': return <DailySales sales={sales} addSale={addSale} />;
      case 'cupCosting': return <CupCosting materials={materials} cupSizes={cupSizes} flavors={flavors} toppings={toppings} recipes={recipes} setRecipes={setRecipes} />;
      case 'inventory': return <Inventory materials={materials} setMaterials={setMaterials} />;
      case 'finance': return <Finance transactions={transactions} setTransactions={setTransactions} />;
      case 'engineering': return <ProductEngineering materials={materials} setMaterials={setMaterials} flavors={flavors} setFlavors={setFlavors} toppings={toppings} setToppings={setToppings} cupSizes={cupSizes} setCupSizes={setCupSizes} />;
      case 'pricing': return <PricingCalculator config={pricingConfig} setConfig={setPricingConfig} />;
      default: return <Dashboard sales={sales} materials={materials} transactions={transactions} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-black text-white">
      {!sidebarOpen && (
        <button onClick={() => setSidebarOpen(true)} className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-red-600 rounded-lg shadow-lg">
          <Menu size={20} />
        </button>
      )}

      <aside className={`${sidebarOpen ? 'w-72' : 'w-0'} transition-all duration-300 bg-zinc-950 border-r border-zinc-900 flex flex-col z-40 overflow-hidden`}>
        <div className="p-6 border-b border-zinc-900">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-red-600 p-2 rounded-xl text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]">
              <IceCream size={24} />
            </div>
            <div className="whitespace-nowrap overflow-hidden">
              <h1 className="font-black text-red-600 leading-tight tracking-tighter text-lg uppercase">Doce Momento</h1>
              <p className="text-[9px] text-zinc-500 uppercase font-black tracking-widest">by Agência ORYON</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === item.id 
                  ? 'bg-red-600 text-white font-bold shadow-lg shadow-red-900/20 translate-x-1' 
                  : 'text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200'
              }`}
            >
              <item.icon size={18} className={activeTab === item.id ? 'text-white' : 'group-hover:text-red-500'} />
              <span className="text-sm font-bold uppercase tracking-tight">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-900 space-y-3">
          <button 
            onClick={() => window.open('https://wa.me/5564993094759', '_blank')}
            className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest transition-all"
          >
            <MessageSquare size={14} className="text-red-600" />
            Suporte Agência
          </button>
          
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <p className="text-[10px] font-black text-zinc-500 mb-2 uppercase tracking-widest">Acesso Restrito</p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-red-600/20 border border-red-600 flex items-center justify-center text-red-600 font-bold text-xs">AD</div>
              <div className="flex flex-col">
                <span className="text-xs font-black text-zinc-200 uppercase">Dona da Loja</span>
                <span className="text-[10px] text-zinc-500">Administrador</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-black">
        <header className="h-16 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 flex items-center justify-between px-8 sticky top-0 z-30">
          <h2 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
            {navItems.find(i => i.id === activeTab)?.label}
          </h2>
          <div className="flex items-center gap-4">
            <div className="px-4 py-1.5 bg-zinc-900 rounded-full border border-zinc-800 flex items-center gap-2">
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Loja Matriz:</span>
              <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Operacional</span>
            </div>
            {sidebarOpen && <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-zinc-500 hover:text-white transition-colors"><X size={20}/></button>}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 animate-fade-in">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
