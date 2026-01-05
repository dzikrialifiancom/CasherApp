
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: AppView.DASHBOARD, label: 'Live Insights', icon: '📊' },
    { id: AppView.REGISTER, label: 'Checkout', icon: '🐔' },
    { id: AppView.INVENTORY, label: 'Stockroom', icon: '📦' },
    { id: AppView.REPORTS, label: 'Sales Log', icon: '📈' },
    { id: AppView.AI_ASSISTANT, label: 'Poultry AI', icon: '✨' },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col shadow-2xl">
      <div className="p-8">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-emerald-500/30 ring-4 ring-emerald-500/10">
            🍗
          </div>
          <div>
            <span className="text-xl font-black tracking-tighter block leading-none">PoultryPro</span>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Slaughterhouse</span>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 mt-4 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
              currentView === item.id
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 translate-x-1'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="font-bold tracking-tight">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
          <p className="text-[10px] text-slate-500 font-black uppercase mb-1">Station 01</p>
          <p className="text-sm font-bold text-slate-200">Main Terminal</p>
          <div className="flex items-center mt-2">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2"></div>
             <span className="text-[10px] font-bold text-emerald-400">ONLINE</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
