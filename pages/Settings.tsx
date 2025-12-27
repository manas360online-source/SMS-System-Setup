
import React, { useState } from 'react';
import { ProviderConfig } from '../types';
import { Save, Server, ShieldCheck, CheckCircle2, ChevronRight, Key, Leaf, Activity, Globe } from 'lucide-react';

const Settings: React.FC = () => {
  const [activeProvider, setActiveProvider] = useState<'Twilio' | 'Exotel'>('Twilio');
  const [config, setConfig] = useState<ProviderConfig>({
    name: 'Twilio',
    accountSid: 'AC882910XX...',
    authToken: '********************************',
    fromNumber: '+1 (888) 360-MANS',
    isActive: true
  });

  const [isSaving, setIsSaving] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1200);
  };

  const handlePulseTest = () => {
    setIsTesting(true);
    setTimeout(() => setIsTesting(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <header>
        <h1 className="text-5xl font-extralight text-white tracking-tighter">Gateway <span className="font-bold">Harmony</span></h1>
        <p className="text-white/40 mt-4 text-xl font-light">Configure Twilio or Exotel for MANS360 delivery.</p>
      </header>

      <div className="flex space-x-4 mb-8">
        {['Twilio', 'Exotel'].map((p) => (
          <button
            key={p}
            onClick={() => setActiveProvider(p as any)}
            className={`px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
              activeProvider === p ? 'bg-white text-slate-900' : 'bg-white/5 text-white/40 hover:bg-white/10'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="glass-card rounded-[4rem] overflow-hidden relative">
        <div className="p-12 border-b border-white/5 bg-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-8">
            <div className="bg-white/10 p-6 rounded-[2.5rem] text-white">
                <Globe size={40} />
            </div>
            <div>
                <h3 className="font-bold text-white text-3xl tracking-tight">{activeProvider} Node</h3>
                <p className="text-white/30 font-bold uppercase tracking-[0.4em] text-[10px] mt-2">Authenticated Primary Gateway</p>
            </div>
          </div>
          <button 
            onClick={handlePulseTest}
            disabled={isTesting}
            className={`flex items-center space-x-3 px-8 py-3 rounded-full border transition-all ${isTesting ? 'bg-teal-400/20 border-teal-400' : 'bg-emerald-400/10 border-emerald-400/20'}`}
          >
            <Activity size={16} className={isTesting ? 'animate-bounce text-teal-400' : 'text-emerald-400'} />
            <span className="text-[10px] font-black uppercase tracking-widest text-white">{isTesting ? 'Pulsing...' : 'Test Connection'}</span>
          </button>
        </div>
        
        <div className="p-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <div className="space-y-4">
                <label className="block text-[10px] uppercase tracking-[0.4em] font-black text-white/30 ml-6">Account SID / Key</label>
                <div className="relative">
                  <Key className="absolute left-8 top-1/2 -translate-y-1/2 text-white/20" size={20} />
                  <input type="text" value={config.accountSid} onChange={(e) => setConfig({...config, accountSid: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] pl-20 pr-8 py-6 outline-none font-mono text-sm text-white/80" />
                </div>
             </div>
             <div className="space-y-4">
                <label className="block text-[10px] uppercase tracking-[0.4em] font-black text-white/30 ml-6">Auth Token</label>
                <div className="relative">
                  <ShieldCheck className="absolute left-8 top-1/2 -translate-y-1/2 text-white/20" size={20} />
                  <input type="password" value={config.authToken} onChange={(e) => setConfig({...config, authToken: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] pl-20 pr-8 py-6 outline-none font-mono text-sm text-white/80" />
                </div>
             </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex justify-end">
             <button onClick={handleSave} disabled={isSaving} className="bg-white text-slate-900 px-12 py-5 rounded-full font-black shadow-2xl hover:scale-105 active:scale-95 transition-all text-xs tracking-widest uppercase">
                {isSaving ? 'Connecting...' : 'Update Node'}
             </button>
          </div>
        </div>
      </div>

      {showToast && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 glass-card border-emerald-400/40 px-12 py-6 rounded-full shadow-2xl animate-fade-in flex items-center space-x-4 z-50">
          <CheckCircle2 className="text-emerald-400" size={28} />
          <span className="text-white font-bold tracking-tight text-lg">MANS360 Provider Linked.</span>
        </div>
      )}
    </div>
  );
};

export default Settings;
