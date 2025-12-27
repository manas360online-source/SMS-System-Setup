
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import TestConsole from './pages/TestConsole';
import Templates from './pages/Templates';
import Logs from './pages/Logs';
import { SMSLog, Template, MessageType, DeliveryStatus } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [logs, setLogs] = useState<SMSLog[]>([
    {
      id: '1',
      recipient: '+91 98765 43210',
      type: MessageType.OTP,
      content: 'Your MANS360 verification code is 492102. Valid for 10 minutes.',
      status: DeliveryStatus.DELIVERED,
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      provider: 'Twilio',
      cost: 0.0075
    },
    {
      id: '2',
      recipient: '+91 98204 66726',
      type: MessageType.SESSION_REMINDER,
      content: 'Reminder: Your therapy session starts in 1 hour. Join: https://mans360.com/j/xyz',
      status: DeliveryStatus.DELIVERED,
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      provider: 'Twilio',
      cost: 0.0075
    },
    {
      id: '3',
      recipient: '+91 99999 88888',
      type: MessageType.CRISIS_ALERT,
      content: 'Emergency support is available 24/7. Call: 9820466726 (AASRA)',
      status: DeliveryStatus.DELIVERED,
      timestamp: new Date(Date.now() - 1000 * 60 * 120),
      provider: 'Twilio',
      cost: 0.012
    }
  ]);

  const [templates, setTemplates] = useState<Template[]>([
    {
      id: 't1',
      type: MessageType.OTP,
      name: 'Identity Check',
      content: 'Your MANS360 verification code is {{code}}. Valid for 10 minutes.',
      variables: ['{{code}}']
    },
    {
      id: 't2',
      type: MessageType.SESSION_REMINDER,
      name: 'Session Alert',
      content: 'Reminder: Your therapy session starts in 1 hour. Join: {{link}}',
      variables: ['{{link}}']
    },
    {
      id: 't3',
      type: MessageType.CRISIS_ALERT,
      name: 'Emergency AASRA',
      content: 'Emergency support is available 24/7. Call: 9820466726 (AASRA)',
      variables: []
    },
    {
      id: 't4',
      type: MessageType.PAYMENT_FAILURE,
      name: 'Payment Notice',
      content: 'Your payment failed. Update card: {{link}}',
      variables: ['{{link}}']
    }
  ]);

  const handleSendLog = (log: SMSLog) => {
    setLogs(prev => [log, ...prev]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard logs={logs} />;
      case 'test-console': return <TestConsole onSend={handleSendLog} />;
      case 'templates': return <Templates templates={templates} setTemplates={setTemplates} />;
      case 'logs': return <Logs logs={logs} />;
      default: return <Dashboard logs={logs} />;
    }
  };

  return (
    <div className="flex h-screen w-screen relative overflow-hidden text-white selection:bg-teal-500/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 h-[calc(100vh-40px)] my-5 mr-5 glass-panel rounded-[2.5rem] overflow-hidden flex flex-col relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-20"></div>
        <div className="flex-1 overflow-y-auto p-12 custom-scroll relative z-10">
           <div key={activeTab} className="max-w-6xl mx-auto page-transition">
              {renderContent()}
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;
