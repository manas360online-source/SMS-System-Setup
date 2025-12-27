import React, { useState } from 'react';
import { Template, MessageType } from '../types';
import { generateSMSTemplate } from '../services/geminiService';
import { Edit2, Sparkles, Check, Plus, X, Trash2, Leaf } from 'lucide-react';

interface TemplatesProps {
  templates: Template[];
  setTemplates: React.Dispatch<React.SetStateAction<Template[]>>;
}

const Templates: React.FC<TemplatesProps> = ({ templates, setTemplates }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState<string | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);

  const handleAiOptimize = async (template: Template) => {
    setLoadingAi(template.id);
    try {
      const improvedContent = await generateSMSTemplate(
        template.type, 
        `Refine this message to be more professional, calm, and clear: "${template.content}"`
      );
      setTemplates(prev => prev.map(t => t.id === template.id ? { ...t, content: improvedContent } : t));
    } finally {
      setLoadingAi(null);
    }
  };

  const handleSave = (id: string, newContent: string) => {
    setTemplates(prev => prev.map(t => t.id === id ? { ...t, content: newContent } : t));
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    setTemplates(prev => prev.filter(t => t.id !== id));
  };

  const handleAddTemplate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newTemplate: Template = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      type: formData.get('type') as MessageType,
      content: formData.get('content') as string,
      variables: (formData.get('variables') as string).split(',').map(v => v.trim()),
    };
    setTemplates(prev => [...prev, newTemplate]);
    setShowNewModal(false);
  };

  return (
    <div className="space-y-12">
      <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-8">
        <div>
          <h1 className="text-5xl font-extralight text-white tracking-tighter">Design <span className="font-bold">Library</span></h1>
          <p className="text-white/40 mt-4 text-xl font-light">Craft the perfect frequency for your message.</p>
        </div>
        <button 
          onClick={() => setShowNewModal(true)}
          className="flex items-center space-x-3 px-10 py-5 bg-white text-slate-900 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-2xl"
        >
          <Plus size={24} />
          <span>New Design</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {templates.map((template) => (
          <div key={template.id} className="glass-card rounded-[3.5rem] overflow-hidden group flex flex-col h-full hover:bg-white/40 transition-all duration-700">
            <div className="p-10 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center space-x-4">
                 <div className={`w-3 h-3 rounded-full ${
                     template.type === MessageType.CRISIS_ALERT ? 'bg-rose-400' : 'bg-emerald-400'
                 } shadow-[0_0_10px_current]`}></div>
                 <h3 className="text-2xl font-extralight text-white tracking-tight">{template.name}</h3>
              </div>
              <span className="text-[10px] bg-white/10 text-white/40 px-4 py-2 rounded-full uppercase tracking-[0.3em] font-black">
                {template.type}
              </span>
            </div>
            
            <div className="p-10 flex-1 flex flex-col">
              {editingId === template.id ? (
                <textarea 
                  className="w-full bg-white/10 border border-white/20 rounded-[2rem] p-8 text-white text-lg focus:bg-white/20 transition-all outline-none leading-relaxed min-h-[180px] font-extralight"
                  defaultValue={template.content}
                  id={`edit-${template.id}`}
                  autoFocus
                />
              ) : (
                <div className="bg-white/5 p-8 rounded-[2rem] border border-white/5 min-h-[180px] flex items-center justify-center relative italic">
                  <p className="text-white/80 text-2xl font-extralight leading-relaxed text-center px-4">"{template.content}"</p>
                </div>
              )}

              <div className="mt-10 flex flex-wrap gap-3">
                {template.variables.map(v => (
                  <span key={v} className="text-[9px] font-black bg-white/10 text-white/60 px-4 py-1.5 rounded-full border border-white/10 uppercase tracking-[0.2em]">
                    {v}
                  </span>
                ))}
              </div>

              <div className="mt-10 pt-10 border-t border-white/5 flex justify-between items-center">
                 <button 
                   onClick={() => handleDelete(template.id)}
                   className="text-white/20 hover:text-rose-400 transition-colors p-4 hover:bg-white/5 rounded-full"
                 >
                   <Trash2 size={20} />
                 </button>
                 
                 <div className="flex space-x-4">
                   {editingId === template.id ? (
                     <button 
                       onClick={() => handleSave(template.id, (document.getElementById(`edit-${template.id}`) as HTMLTextAreaElement).value)}
                       className="flex items-center space-x-3 bg-white text-slate-900 px-10 py-4 rounded-full font-bold transition-all shadow-xl hover:scale-105 active:scale-95"
                     >
                       <Check size={20} />
                       <span>Save Design</span>
                     </button>
                   ) : (
                     <>
                        <button 
                            onClick={() => handleAiOptimize(template)}
                            disabled={!!loadingAi}
                            className={`flex items-center space-x-3 text-white/40 hover:text-white hover:bg-white/10 px-8 py-4 rounded-full transition-all ${loadingAi === template.id ? 'animate-pulse' : ''}`}
                        >
                            <Sparkles size={20} className={loadingAi === template.id ? 'animate-spin' : ''} />
                            <span className="text-sm font-bold tracking-tight">AI Polish</span>
                        </button>
                        <button 
                            onClick={() => setEditingId(template.id)}
                            className="flex items-center space-x-3 text-white/40 hover:text-white hover:bg-white/10 px-8 py-4 rounded-full transition-all"
                        >
                            <Edit2 size={20} />
                            <span className="text-sm font-bold tracking-tight">Refine</span>
                        </button>
                     </>
                   )}
                 </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-slate-950/60 backdrop-blur-xl animate-fade-in">
          <div className="glass-card w-full max-w-2xl rounded-[4rem] p-16 relative overflow-hidden">
            <button onClick={() => setShowNewModal(false)} className="absolute right-12 top-12 text-white/20 hover:text-white transition-colors">
              <X size={32} />
            </button>
            <h2 className="text-4xl font-extralight text-white mb-12 tracking-tight">New <span className="font-bold">Echo Design</span></h2>
            <form onSubmit={handleAddTemplate} className="space-y-8">
              <div className="space-y-3">
                <label className="block text-[10px] uppercase tracking-[0.4em] font-black text-white/30 ml-6">Design Name</label>
                <input name="name" required className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] px-8 py-6 outline-none focus:bg-white/10 transition text-white text-lg font-extralight" placeholder="e.g. Welcome Whisper" />
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="block text-[10px] uppercase tracking-[0.4em] font-black text-white/30 ml-6">Echo Type</label>
                  <select name="type" className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] px-8 py-6 outline-none focus:bg-white/10 transition text-white text-lg font-extralight appearance-none">
                    {Object.values(MessageType).map(type => <option key={type} value={type} className="bg-slate-900">{type}</option>)}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="block text-[10px] uppercase tracking-[0.4em] font-black text-white/30 ml-6">Variables</label>
                  <input name="variables" className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] px-8 py-6 outline-none focus:bg-white/10 transition text-white text-lg font-extralight" placeholder="{{name}}, {{code}}" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="block text-[10px] uppercase tracking-[0.4em] font-black text-white/30 ml-6">Content</label>
                <textarea name="content" required rows={4} className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] px-8 py-6 outline-none focus:bg-white/10 transition text-white text-xl font-extralight leading-relaxed" placeholder="Draft your whisper..."></textarea>
              </div>
              <div className="pt-8 flex justify-end">
                <button type="submit" className="bg-white text-slate-900 px-16 py-6 rounded-full font-black shadow-2xl hover:scale-105 active:scale-95 transition-all tracking-widest uppercase text-xs">
                  Manifest Design
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Templates;