
import React from 'react';
import { Sale } from '../types';

interface ReportsProps {
  sales: Sale[];
}

const Reports: React.FC<ReportsProps> = ({ sales }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-100">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">Sales & Logistics Log</h2>
            <p className="text-slate-500 font-medium">Historical data for batch sales and slaughter services.</p>
          </div>
          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-black uppercase transition-all">Export CSV</button>
            <button className="px-4 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-xl text-xs font-black uppercase transition-all">Print Daily Summary</button>
          </div>
        </div>
        
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full">
            <thead>
              <tr className="text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-4">
                <th className="pb-4 px-2">Timestamp</th>
                <th className="pb-4 px-2">Batch / Customer</th>
                <th className="pb-4 px-2">Manifest Summary</th>
                <th className="pb-4 px-2">Total Paid</th>
                <th className="pb-4 px-2">Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {sales.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center">
                    <div className="opacity-30">
                      <span className="text-5xl block mb-2">📉</span>
                      <p className="text-lg font-black text-slate-800 uppercase tracking-widest">No Transactions Found</p>
                    </div>
                  </td>
                </tr>
              ) : (
                sales.slice().reverse().map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-5 px-2">
                      <p className="text-sm font-bold text-slate-800">{new Date(sale.timestamp).toLocaleDateString()}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{new Date(sale.timestamp).toLocaleTimeString()}</p>
                    </td>
                    <td className="py-5 px-2">
                      <p className="text-sm font-black text-slate-900">{sale.customerName || 'Walk-in'}</p>
                      <p className="text-[10px] font-mono text-slate-400 font-bold">{sale.id}</p>
                    </td>
                    <td className="py-5 px-2 text-xs text-slate-500 max-w-xs">
                      <div className="flex flex-wrap gap-1">
                        {sale.items.map((item, idx) => (
                          <span key={idx} className="bg-slate-100 px-2 py-0.5 rounded-md font-bold text-[10px]">
                            {item.quantity}{item.unit === 'kg' ? 'kg' : 'x'} {item.name}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-5 px-2">
                       <p className="text-sm font-black text-emerald-600">${sale.total.toFixed(2)}</p>
                       <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">incl. VAT</p>
                    </td>
                    <td className="py-5 px-2">
                      <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest border ${
                        sale.paymentMethod === 'qris' 
                          ? 'bg-indigo-50 text-indigo-600 border-indigo-100' 
                          : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                      }`}>
                        {sale.paymentMethod}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
