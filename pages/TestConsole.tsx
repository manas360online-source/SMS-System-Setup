
import React, { useState } from 'react';
import { MessageType, SMSLog, DeliveryStatus } from '../types';
import { generateSMSTemplate } from '../services/geminiService';
import { Send, Phone, Calendar, AlertCircle, CreditCard, Box, ShieldCheck, Terminal } from 'lucide-react';

interface TestConsoleProps {
  onSend: (log: SMSLog) => void;
}

const TestConsole: React.FC<TestConsoleProps> = ({ onSend }) => {
  const [phoneNumber, setPhoneNumber] = useState('+91 98204 66726');
  const [isSending, setIsSending] = useState(false);
  const [lastSent, setLastSent] = useState<SMSLog | null>(null);

  const scenarios = [
    { 
      type: MessageType.OTP, 
      label: 'OTP Verification', 
      desc: 'Verify phone number', 
      icon: ShieldCheck, 
      staticContent: 'Your MANS360 verification code is 882190. Valid for 10 minutes.' 
    },
    { 
      type: MessageType.SESSION_REMINDER, 
      label: 'Session Start', 
      desc: '1h before meeting', 
      icon: Calendar, 
      staticContent: 'Reminder: Your therapy session starts in 1 hour. Join: https://mans360.com/j/meeting' 
    },
    { 
      type: MessageType.CRISIS_ALERT, 
      label: 'Emergency (AASRA)', 
      desc: '24/7 Support line', 
      icon: AlertCircle, 
      staticContent: 'Emergency support is available 24/7. Call: 9820466726 (AASRA)' 
    },
    { 
      type: MessageType.PAYMENT_FAILURE, 
      label: 'Payment Failed', 
      desc: 'Billing correction', 
      icon: CreditCard, 
      staticContent: 'Your payment failed. Update card: https://mans360.com/billing' 
    },
  ];

  const handleSimulateSend = async (scenario: any) => {
    if (!phoneNumber) return;
    setIsSending(true);
    setLastSent(null);
    
    // Simulate minor delay for "network request"
    setTimeout(() => {
      const newLog: SMSLog = {
        id: Math.random().toString(36).substr(2, 9),
        recipient: phoneNumber,
        type: scenario.type,
        content: scenario.staticContent,
        status: DeliveryStatus.DELIVERED,
        timestamp: new Date(),
        provider: 'Twilio',
        cost: 0.0075
      };
      onSend(newLog);
      setLastSent(newLog);
      setIsSending(false);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header className="text-center">
        <h1 className="text-5xl font-extralight text-white tracking-tighter">Whisper <span className="font-bold">Testbed</span></h1>
        <p className="text-white/40 mt-3 text-xl font-light">Test MANS360 mission-critical messaging flows.</p>
      </header>

      <div className="glass-card p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
           <Terminal size={100} />
        </div>
        <label className="block text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] mb-6 ml-4">Recipient Phone Number</label>
        <div className="relative">
          <Phone className={`absolute left-8 top-1/2 -translate-y-1/2 text-white/20 transition-all duration-700 ${isSending ? 'animate-pulse' : 'text-white/40'}`} size={28} />
          <input
            type="text"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            disabled={isSending}
            className="block w-full pl-24 pr-10 py-8 bg-white/5 border border-white/10 rounded-[2.5rem] outline-none text-2xl font-extralight text-white placeholder-white/10"
            placeholder="+91 00000 00000"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {scenarios.map((scenario) => {
          const Icon = scenario.icon;
          return (
            <button
              key={scenario.type}
              onClick={() => handleSimulateSend(scenario)}
              disabled={isSending}
              className={`flex items-center p-8 rounded-[2.5rem] glass-card hover:scale-[1.02] active:scale-95 transition-all duration-500 group relative overflow-hidden ${isSending ? 'opacity-30' : ''}`}
            >
              <div className="p-5 rounded-2xl bg-white/10 text-white mr-6 group-hover:bg-white group-hover:text-slate-900 transition-all duration-300">
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-white text-lg tracking-tight">{scenario.label}</h3>
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">{scenario.desc}</p>
              </div>
              <Send className="ml-auto text-white/10 group-hover:text-white transition-colors" size={18} />
            </button>
          );
        })}
      </div>

      {lastSent && (
        <div className="glass-card p-10 rounded-[3rem] animate-fade-in-up border-l-4 border-teal-400">
           <div className="flex items-center space-x-4 mb-6">
              <div className="w-10 h-10 bg-teal-400/20 rounded-xl flex items-center justify-center text-teal-400">
                <ShieldCheck size={24} />
              </div>
              <div>
                <span className="text-xs font-bold text-teal-400 uppercase tracking-widest">Signal Delivered</span>
                <p className="text-[10px] text-white/20 mt-1 uppercase font-bold tracking-widest">Dispatched via Twilio Node</p>
              </div>
           </div>
           <p className="text-2xl font-extralight text-white leading-relaxed italic border-l border-white/10 pl-6">"{lastSent.content}"</p>
        </div>
      )}
    </div>
  );
};

export default TestConsole;
