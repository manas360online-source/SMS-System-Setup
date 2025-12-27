
import React from 'react';
import { SMSLog, DeliveryStatus } from '../types';
import { 
  XAxis, YAxis, Tooltip, ResponsiveContainer, 
  AreaChart, Area
} from 'recharts';
import { CheckCircle, Wind, CloudRain, Shield, Bell, CreditCard, Package } from 'lucide-react';

interface DashboardProps {
  logs: SMSLog[];
}

const Dashboard: React.FC<DashboardProps> = ({ logs }) => {
  const totalSent = logs.length;
  const delivered = logs.filter(l => l.status === DeliveryStatus.DELIVERED).length;
  const rate = totalSent > 0 ? ((delivered / totalSent) * 100).toFixed(1) : "99.8";

  const flowData = [
    { name: '00:00', value: 40 }, { name: '04:00', value: 120 },
    { name: '08:00', value: 85 }, { name: '12:00', value: 160 },
    { name: '16:00', value: 90 }, { name: '20:00', value: 50 },
  ];

  const MetricCard = ({ title, value, subtext, icon: Icon, colorClass }: any) => (
    <div className="glass-card p-8 rounded-[2rem] group">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-4 rounded-[1.25rem] ${colorClass} bg-opacity-10 text-white flex items-center justify-center border border-white/5 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div>
        <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] mb-2">{title}</p>
        <h3 className="text-4xl font-extralight text-white tracking-tight mb-2">{value}</h3>
        <p className="text-xs text-white/40 font-medium italic">{subtext}</p>
      </div>
    </div>
  );

  const complianceItems = [
    { label: 'OTP Verification', icon: Shield, status: 'Active', target: '99.9%' },
    { label: 'Crisis Alerts', icon: Bell, status: 'Active', target: '< 2s' },
    { label: 'Payment Sync', icon: CreditCard, status: 'Stable', target: 'Retry OK' },
    { label: 'Tracking Node', icon: Package, status: 'Healthy', target: 'Real-time' },
  ];

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <header>
          <h1 className="text-5xl font-extralight text-white tracking-tighter">System <span className="font-bold">Reflection</span></h1>
          <p className="text-white/40 mt-3 text-xl font-light">Harmonious pulse detected across all gateways.</p>
        </header>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricCard title="Presence" value={`${rate}%`} subtext="Delivery SLO Compliance" icon={CheckCircle} colorClass="bg-teal-400" />
        <MetricCard title="Vibration" value={totalSent} subtext="Signals Manifested" icon={Wind} colorClass="bg-indigo-400" />
        <MetricCard title="Static" value={logs.filter(l => l.status === 'Failed').length} subtext="Network Dropouts" icon={CloudRain} colorClass="bg-rose-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 glass-card p-10 rounded-[2.5rem] border-white/10 relative overflow-hidden">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-2xl font-extralight text-white">Flow Spectrum</h3>
              <p className="text-[10px] text-white/30 mt-1 uppercase tracking-widest font-bold">Volume Transmission Analysis</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={flowData}>
                <defs>
                  <linearGradient id="flowGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0.4}/>
                    <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="value" stroke="#2dd4bf" strokeWidth={4} fill="url(#flowGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-10 rounded-[2.5rem] border-white/10 flex flex-col">
          <h3 className="text-2xl font-extralight text-white mb-8">Platform Vitality</h3>
          <div className="space-y-6 flex-1">
             {complianceItems.map((item, idx) => (
               <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-white/5 rounded-xl text-white/60 group-hover:text-teal-400 transition-colors">
                      <item.icon size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white/80">{item.label}</p>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{item.target}</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-black text-teal-400 uppercase tracking-widest">{item.status}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
