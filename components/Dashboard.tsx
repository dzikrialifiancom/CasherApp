
import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Product, Sale } from '../types';

interface DashboardProps {
  sales: Sale[];
  products: Product[];
}

const Dashboard: React.FC<DashboardProps> = ({ sales, products }) => {
  const totalRevenue = useMemo(() => sales.reduce((sum, s) => sum + s.total, 0), [sales]);
  const totalOrders = sales.length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const lowStockCount = products.filter(p => p.stock < 15).length;

  const chartData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const now = new Date();
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(now.getDate() - i);
      const label = days[d.getDay()];
      const dayTotal = sales
        .filter(s => new Date(s.timestamp).toLocaleDateString() === d.toLocaleDateString())
        .reduce((sum, s) => sum + s.total, 0);
      result.push({ name: label, total: dayTotal });
    }
    return result;
  }, [sales]);

  const stats = [
    { label: 'Total Sales', value: `$${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, icon: '💵', color: 'emerald' },
    { label: 'Active Batches', value: totalOrders.toString(), icon: '📦', color: 'slate' },
    { label: 'Average Ticket', value: `$${avgOrderValue.toFixed(2)}`, icon: '📊', color: 'indigo' },
    { label: 'Critical Stock', value: lowStockCount.toString(), icon: '🚨', color: 'rose' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center space-x-4">
            <div className={`w-14 h-14 rounded-2xl bg-${stat.color}-50 flex items-center justify-center text-3xl shadow-inner`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-black text-slate-900 leading-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm h-[420px]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-800">Slaughter Throughput (7 Days)</h3>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">LIVE DATA</span>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11, fontWeight: 700}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11, fontWeight: 700}} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="total" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorTotal)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-xl shadow-slate-200">
          <h3 className="text-xl font-black mb-6 tracking-tight">Recent Batch Activity</h3>
          <div className="space-y-4">
            {sales.slice(-6).reverse().map((sale, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b border-slate-800 last:border-0">
                <div>
                  <p className="text-xs font-black text-emerald-400"># {sale.id.slice(-6)}</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">{new Date(sale.timestamp).toLocaleTimeString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-100">${sale.total.toFixed(2)}</p>
                  <p className={`text-[10px] font-black uppercase ${sale.paymentMethod === 'qris' ? 'text-indigo-400' : 'text-emerald-500'}`}>
                    {sale.paymentMethod}
                  </p>
                </div>
              </div>
            ))}
            {sales.length === 0 && <p className="text-slate-600 italic text-sm text-center py-10">Waiting for first batch...</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
