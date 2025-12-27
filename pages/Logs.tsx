
import React, { useState } from 'react';
import { SMSLog, DeliveryStatus } from '../types';
import { analyzeDeliveryFailure } from '../services/geminiService';
import { Search, Filter, Download, MoreHorizontal, Wind, Sparkles, X } from 'lucide-react';

interface LogsProps {
  logs: SMSLog[];
}

const Logs: React.FC<LogsProps> = ({ logs }) => {
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [aiInsight, setAiInsight] = useState<{id: string, text: string} | null>(null);

  const handleAnalyze = async (log: SMSLog) => {
    setAnalyzingId(log.id);
    const insight = await analyzeDeliveryFailure(`${log.type} message to ${log.recipient} failed via ${log.provider}.`);
    setAiInsight({ id: log.id, text: insight });
    setAnalyzingId(null);
  };

  return (
    <div className="space-y-12 relative">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-8">
        <div>
          <h1 className="text-5xl font-extralight text-white tracking-tighter">Archive of <span className="font-bold">Echoes</span></h1>
          <p className="text-white/40 mt-4 text-xl font-light">Total oversight of all outbound transmissions.</p>
        </div>
        <div className="flex space-x-4">
           <button className="flex items-center space-x-3 px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-xl">
             <Download size={18} />
             <span>Export Logs</span>
           </button>
        </div>
      </div>

      <div className="glass-card rounded-[3.5rem] overflow-hidden">
        <div className="p-8 border-b border-white/5 bg-white/5">
           <div className="relative group max-w-lg">
             <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20" size={24} />
             <input type="text" placeholder="Search recipients or types..." className="w-full pl-16 pr-8 py-6 bg-white/5 border border-white/10 rounded-[2.5rem] outline-none text-white text-lg font-extralight" />
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold border-b border-white/5 bg-white/5">
              <tr>
                <th className="px-10 py-8">Status</th>
                <th className="px-10 py-8">Recipient</th>
                <th className="px-10 py-8">Gateway</th>
                <th className="px-10 py-8">Time</th>
                <th className="px-10 py-8">Insight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-white/5 transition-all group">
                  <td className="px-10 py-10">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                      log.status === DeliveryStatus.DELIVERED ? 'bg-emerald-400/10 text-emerald-400' : 'bg-rose-400/10 text-rose-400'
                    }`}>{log.status}</span>
                  </td>
                  <td className="px-10 py-10">
                    <div className="text-white text-lg font-light">{log.recipient}</div>
                    <div className="text-[10px] text-white/20 font-bold uppercase tracking-widest mt-1">{log.type}</div>
                  </td>
                  <td className="px-10 py-10 font-mono text-xs text-white/40">{log.provider}</td>
                  <td className="px-10 py-10 text-sm text-white/40">{log.timestamp.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</td>
                  <td className="px-10 py-10">
                    {log.status === DeliveryStatus.FAILED ? (
                      <button 
                        onClick={() => handleAnalyze(log)}
                        disabled={analyzingId === log.id}
                        className="flex items-center space-x-2 text-rose-400/60 hover:text-rose-400 transition-colors"
                      >
                        <Sparkles size={16} className={analyzingId === log.id ? 'animate-spin' : ''} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Diagnose</span>
                      </button>
                    ) : (
                      <div className="w-2 h-2 bg-white/5 rounded-full"></div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {aiInsight && (
        <div className="fixed bottom-12 right-12 w-96 glass-card p-8 rounded-[2.5rem] border-teal-400/30 animate-fade-in shadow-2xl z-50">
           <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-3 text-teal-400">
                <Sparkles size={20} />
                <span className="text-xs font-black uppercase tracking-widest">AI Echo Insight</span>
              </div>
              <button onClick={() => setAiInsight(null)} className="text-white/20 hover:text-white"><X size={18} /></button>
           </div>
           <p className="text-white/80 font-light leading-relaxed italic">"{aiInsight.text}"</p>
        </div>
      )}
    </div>
  );
};

export default Logs;
