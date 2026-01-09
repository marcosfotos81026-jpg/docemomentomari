
import React from 'react';
import { Sale, RawMaterial, Transaction } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, TrendingUp, AlertTriangle, ShoppingCart, BarChart3 } from 'lucide-react';

interface DashboardProps {
  sales: Sale[];
  materials: RawMaterial[];
  transactions: Transaction[];
}

const Dashboard: React.FC<DashboardProps> = ({ sales, materials, transactions }) => {
  const totalRevenue = sales.reduce((acc, s) => acc + s.total, 0);
  const totalOrders = sales.length;
  const avgTicket = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  
  const lowStockItems = materials.filter(m => m.currentStock <= m.minStock);

  const salesBySource = [
    { name: 'iFood', value: sales.filter(s => s.source === 'iFood').length },
    { name: 'Balcão', value: sales.filter(s => s.source === 'Balcão').length },
    { name: 'WhatsApp', value: sales.filter(s => s.source === 'WhatsApp').length },
  ].filter(i => i.value > 0);

  if (salesBySource.length === 0) {
    salesBySource.push({ name: 'iFood', value: 45 }, { name: 'Balcão', value: 30 }, { name: 'WhatsApp', value: 25 });
  }

  const COLORS = ['#dc2626', '#991b1b', '#450a0a', '#ef4444'];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 shadow-2xl group hover:border-red-600 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-red-600/10 p-2 rounded-xl text-red-600">
              <TrendingUp size={20} />
            </div>
            <span className="flex items-center text-emerald-500 text-xs font-black">
              +12.5% <ArrowUpRight size={14} />
            </span>
          </div>
          <p className="text-zinc-500 text-xs font-black uppercase tracking-widest mb-1">Faturamento Hoje</p>
          <h3 className="text-3xl font-black text-white tracking-tighter">R$ {totalRevenue.toFixed(2)}</h3>
        </div>

        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 shadow-2xl group hover:border-red-600 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-red-600/10 p-2 rounded-xl text-red-600">
              <ShoppingCart size={20} />
            </div>
          </div>
          <p className="text-zinc-500 text-xs font-black uppercase tracking-widest mb-1">Total Pedidos</p>
          <h3 className="text-3xl font-black text-white tracking-tighter">{totalOrders}</h3>
        </div>

        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 shadow-2xl group hover:border-red-600 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-red-600/10 p-2 rounded-xl text-red-600">
              <BarChart3 size={20} />
            </div>
          </div>
          <p className="text-zinc-500 text-xs font-black uppercase tracking-widest mb-1">Ticket Médio</p>
          <h3 className="text-3xl font-black text-white tracking-tighter">R$ {avgTicket.toFixed(2)}</h3>
        </div>

        <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-900 shadow-2xl group hover:border-red-600 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div className={`p-2 rounded-xl ${lowStockItems.length > 0 ? 'bg-red-600 text-white animate-pulse' : 'bg-zinc-900 text-zinc-500'}`}>
              <AlertTriangle size={20} />
            </div>
          </div>
          <p className="text-zinc-500 text-xs font-black uppercase tracking-widest mb-1">Itens Críticos</p>
          <h3 className="text-3xl font-black text-white tracking-tighter">{lowStockItems.length}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-zinc-950 p-8 rounded-3xl border border-zinc-900 shadow-2xl">
          <h4 className="text-lg font-black text-white uppercase tracking-tighter mb-8">Performance Semanal</h4>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { date: 'Seg', sales: 400 }, { date: 'Ter', sales: 300 }, { date: 'Qua', sales: 600 },
                { date: 'Qui', sales: 800 }, { date: 'Sex', sales: 1200 }, { date: 'Sáb', sales: 1500 },
                { date: 'Dom', sales: 1300 },
              ]}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#18181b" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#52525b', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#52525b', fontSize: 10, fontWeight: 700}} />
                <Tooltip contentStyle={{backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px'}} />
                <Area type="monotone" dataKey="sales" stroke="#dc2626" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-zinc-950 p-8 rounded-3xl border border-zinc-900 shadow-2xl">
          <h4 className="text-lg font-black text-white uppercase tracking-tighter mb-8">Distribuição</h4>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={salesBySource} innerRadius={70} outerRadius={90} paddingAngle={8} dataKey="value">
                  {salesBySource.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 space-y-3">
            {salesBySource.map((s, idx) => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[idx % COLORS.length]}}></div>
                  <span className="text-xs font-bold text-zinc-400">{s.name}</span>
                </div>
                <span className="text-sm font-black text-white">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
