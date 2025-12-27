
import React from 'react';
import { LayoutDashboard, Send, Sparkles, Activity, Leaf } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Reflection', icon: LayoutDashboard },
    { id: 'test-console', label: 'Whisper', icon: Send },
    { id: 'templates', label: 'Library', icon: Sparkles },
    { id: 'logs', label: 'Echoes', icon: Activity },
  ];

  return (
    <div className="w-24 lg:w-72 h-[calc(100vh-40px)] m-5 glass-panel rounded-[3rem] flex flex-col items-center py-12 transition-all duration-700">
      <div className="mb-16 flex flex-col items-center group cursor-pointer">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-[2.5rem] flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-500">
           <Leaf className="w-8 h-8 text-white" />
        </div>
        <span className="hidden lg:block text-white font-extrabold text-[10px] mt-6 tracking-[0.5em] uppercase opacity-40">Notify</span>
      </div>

      <nav className="flex-1 w-full px-6 space-y-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-center lg:justify-start space-x-0 lg:space-x-5 px-6 py-5 rounded-[2.5rem] transition-all duration-500 relative group ${
                isActive 
                  ? 'bg-white text-slate-900 shadow-2xl' 
                  : 'text-white/40 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} className="group-hover:rotate-6 transition-transform" />
              <span className={`hidden lg:block font-medium text-sm tracking-tight ${isActive ? 'opacity-100' : 'opacity-60'}`}>{item.label}</span>
              {isActive && (
                 <div className="absolute right-4 w-1.5 h-1.5 bg-sky-400 rounded-full shadow-lg"></div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto px-6 w-full">
        <div className="bg-white/10 rounded-[2rem] p-6 text-center border border-white/10">
          <div className="w-2 h-2 bg-emerald-400 rounded-full mx-auto mb-3 animate-pulse shadow-[0_0_10px_#10b981]"></div>
          <p className="hidden lg:block text-[9px] text-white/40 uppercase font-black tracking-widest">Steady Flow</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
