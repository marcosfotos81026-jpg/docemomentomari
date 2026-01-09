
import React, { useState, useMemo } from 'react';
import { PricingConfig } from '../types';
import { 
  TrendingUp, 
  Smartphone, 
  Settings2, 
  Store,
  Calculator,
  Info,
  DollarSign,
  Percent,
  PieChart as PieChartIcon,
  ShieldCheck,
  Zap,
  HelpCircle
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

interface PricingCalculatorProps {
  config: PricingConfig;
  setConfig: (config: PricingConfig) => void;
}

const PricingCalculator: React.FC<PricingCalculatorProps> = ({ config, setConfig }) => {
  // Estados locais para inputs rápidos
  const [localConfig, setLocalConfig] = useState<PricingConfig>(config);
  const [productionCost, setProductionCost] = useState(6.50); // Custo médio de um copo montado
  
  // Cálculo de Custo Fixo Proporcional
  const fixedCostPercentage = useMemo(() => {
    if (localConfig.averageMonthlySales <= 0) return 0;
    return (localConfig.monthlyFixedCosts / localConfig.averageMonthlySales) * 100;
  }, [localConfig.monthlyFixedCosts, localConfig.averageMonthlySales]);

  // Preço Sugerido Balcão (Markup)
  // Fórmula: Preço = Custo / (1 - (Taxas + Margem Desejada + Custo Fixo%))
  const priceBalcao = useMemo(() => {
    const totalDeductions = (localConfig.desiredProfitMargin + localConfig.cardFee + localConfig.taxFee + fixedCostPercentage) / 100;
    if (totalDeductions >= 1) return productionCost * 5; // Fallback para não quebrar
    return productionCost / (1 - totalDeductions);
  }, [productionCost, localConfig, fixedCostPercentage]);

  // Preço Sugerido iFood (Equilíbrio de Margem)
  const priceIfood = useMemo(() => {
    const ifoodMarkup = localConfig.ifoodFee / 100;
    return priceBalcao / (1 - ifoodMarkup);
  }, [priceBalcao, localConfig.ifoodFee]);

  // Dados para o gráfico de composição do preço
  const pieData = [
    { name: 'Custo Insumos', value: productionCost, color: '#dc2626' },
    { name: 'Custos Fixos', value: (priceBalcao * fixedCostPercentage) / 100, color: '#991b1b' },
    { name: 'Taxas & Impostos', value: (priceBalcao * (localConfig.cardFee + localConfig.taxFee)) / 100, color: '#450a0a' },
    { name: 'Lucro Líquido', value: (priceBalcao * localConfig.desiredProfitMargin) / 100, color: '#ef4444' },
  ];

  const updateConfig = (key: keyof PricingConfig, value: number) => {
    const next = { ...localConfig, [key]: value };
    setLocalConfig(next);
    setConfig(next);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      {/* Header Informativo */}
      <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-3xl flex items-start gap-4 shadow-2xl">
        <div className="bg-red-600/10 p-3 rounded-2xl text-red-600">
          <Zap size={24} />
        </div>
        <div>
          <h2 className="text-lg font-black text-white uppercase tracking-tighter">Engenharia de Lucro Pro</h2>
          <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest leading-relaxed">
            Esta ferramenta calcula o preço ideal baseada no seu **Custo Fixo Real**. 
            Não basta cobrir o sorvete, cada venda precisa pagar uma parte do seu aluguel.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COLUNA 1: INPUTS DE CUSTOS OPERACIONAIS */}
        <div className="space-y-6">
          <div className="bg-zinc-950 p-6 rounded-[2.5rem] border border-zinc-900 shadow-2xl">
            <h3 className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-6 flex items-center gap-2">
              <DollarSign size={14} /> Custos da Estrutura
            </h3>
            
            <div className="space-y-5">
              <div>
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Despesas Fixas Mensais (R$)</label>
                <div className="relative">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 font-bold text-xs">R$</span>
                   <input 
                    type="number" 
                    value={localConfig.monthlyFixedCosts}
                    onChange={(e) => updateConfig('monthlyFixedCosts', Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl pl-10 pr-4 py-4 text-sm font-black text-white outline-none focus:ring-2 focus:ring-red-600 transition-all"
                   />
                </div>
                <p className="text-[9px] text-zinc-600 mt-2 font-bold italic uppercase">Aluguel + Luz + Água + Salários + Marketing</p>
              </div>

              <div>
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-2">Faturamento Médio Alvo (R$)</label>
                <div className="relative">
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 font-bold text-xs">R$</span>
                   <input 
                    type="number" 
                    value={localConfig.averageMonthlySales}
                    onChange={(e) => updateConfig('averageMonthlySales', Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl pl-10 pr-4 py-4 text-sm font-black text-white outline-none focus:ring-2 focus:ring-red-600 transition-all"
                   />
                </div>
              </div>

              <div className="bg-red-600/5 border border-red-600/10 p-4 rounded-2xl">
                <p className="text-[9px] font-black text-zinc-400 uppercase mb-1">Impacto do Custo Fixo:</p>
                <p className="text-xl font-black text-red-500">{fixedCostPercentage.toFixed(2)}% <span className="text-[10px] text-zinc-600">por venda</span></p>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 p-6 rounded-[2.5rem] border border-zinc-900 shadow-2xl">
            <h3 className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Percent size={14} /> Taxas Variáveis
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Margem de Lucro Desejada', key: 'desiredProfitMargin', icon: TrendingUp },
                { label: 'Impostos (Simples/DAS)', key: 'taxFee', icon: ShieldCheck },
                { label: 'Taxa Cartão/Pix (Média)', key: 'cardFee', icon: Calculator },
                { label: 'Taxa iFood Marketplace', key: 'ifoodFee', icon: Smartphone },
              ].map((item) => (
                <div key={item.key}>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[9px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-1">
                      <item.icon size={10} className="text-zinc-600" /> {item.label}
                    </label>
                    <span className="text-[10px] font-black text-zinc-300">{localConfig[item.key as keyof PricingConfig]}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max={item.key === 'desiredProfitMargin' ? '70' : '40'} 
                    value={localConfig[item.key as keyof PricingConfig]} 
                    onChange={(e) => updateConfig(item.key as keyof PricingConfig, Number(e.target.value))}
                    className="w-full accent-red-600 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer" 
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COLUNA 2: SIMULADOR DE PRODUTO ESPECÍFICO */}
        <div className="space-y-6">
          <div className="bg-zinc-950 p-8 rounded-[2.5rem] border border-zinc-900 shadow-2xl h-full flex flex-col">
            <h3 className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-8 flex items-center gap-2">
              <PieChartIcon size={14} /> Análise de Composição
            </h3>
            
            <div className="flex-1 flex flex-col items-center justify-center">
               <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                        ))}
                      </Pie>
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px', fontSize: '10px', fontWeight: 'bold' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
               </div>

               <div className="grid grid-cols-2 gap-4 w-full mt-4">
                  {pieData.map(item => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{backgroundColor: item.color}}></div>
                      <span className="text-[9px] font-black text-zinc-500 uppercase tracking-tighter truncate">{item.name}</span>
                    </div>
                  ))}
               </div>
            </div>

            <div className="mt-8 pt-8 border-t border-zinc-900">
               <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-4">Simular Custo do Produto (R$)</label>
               <input 
                type="number" 
                step="0.01"
                value={productionCost}
                onChange={(e) => setProductionCost(Number(e.target.value))}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-6 py-5 text-2xl font-black text-white outline-none focus:ring-2 focus:ring-red-600"
               />
               <p className="text-[9px] text-zinc-500 mt-3 font-bold uppercase flex items-center gap-1">
                 <HelpCircle size={10} /> Inclua: Copo + Tampa + Sorvete + Colher
               </p>
            </div>
          </div>
        </div>

        {/* COLUNA 3: RESULTADOS E PREÇOS SUGERIDOS */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-red-600 to-red-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group border border-red-500/30">
            <Store className="absolute -bottom-4 -right-4 text-white/10 group-hover:scale-110 transition-transform duration-700" size={160} />
            <div className="relative z-10">
              <span className="bg-white/20 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white border border-white/20">Preço Balcão Sugerido</span>
              <div className="flex items-baseline gap-2 mt-6">
                <span className="text-6xl font-black text-white tracking-tighter">R$ {priceBalcao.toFixed(2)}</span>
              </div>
              <div className="mt-6 space-y-2">
                <div className="flex justify-between text-[10px] font-black text-red-100 uppercase">
                  <span>Lucro Real por Unidade:</span>
                  <span>R$ {(priceBalcao * (localConfig.desiredProfitMargin / 100)).toFixed(2)}</span>
                </div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                   <div className="bg-white h-full" style={{ width: `${localConfig.desiredProfitMargin}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-950 p-8 rounded-[2.5rem] border border-zinc-900 shadow-2xl relative overflow-hidden group">
            <Smartphone className="absolute -bottom-4 -right-4 text-zinc-900/50 group-hover:scale-110 transition-transform duration-700" size={160} />
            <div className="relative z-10">
              <span className="bg-red-600/10 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-red-500 border border-red-600/20">Preço Delivery Sugerido</span>
              <div className="flex items-baseline gap-2 mt-6">
                <span className="text-6xl font-black text-white tracking-tighter">R$ {priceIfood.toFixed(2)}</span>
              </div>
              <p className="text-[10px] font-bold text-zinc-500 mt-4 uppercase leading-relaxed">
                Este valor garante que você ganhe os mesmos <span className="text-white">R$ {(priceBalcao * (localConfig.desiredProfitMargin / 100)).toFixed(2)}</span> líquidos mesmo pagando a taxa do iFood.
              </p>
            </div>
          </div>

          <div className="bg-zinc-900/30 p-6 rounded-3xl border border-dashed border-zinc-800">
             <h4 className="text-[9px] font-black text-zinc-500 uppercase tracking-widest mb-4">Resumo do Markup Operacional</h4>
             <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-tighter">
                   <span className="text-zinc-500">Markup Total</span>
                   <span className="text-white">{(priceBalcao / productionCost).toFixed(2)}x</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-tighter">
                   <span className="text-zinc-500">Ponto de Equilíbrio (Cops/mês)</span>
                   <span className="text-emerald-500">{(localConfig.monthlyFixedCosts / (priceBalcao - productionCost)).toFixed(0)} un.</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCalculator;
