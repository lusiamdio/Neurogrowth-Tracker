import { motion } from 'motion/react';
import { Blocks, Search, PlusCircle, CheckCircle2, Zap, ArrowRight, Star } from 'lucide-react';
import { cn } from '../lib/utils';

const plugins = [
  { id: 'p1', name: 'Neuro Notetaker', category: 'AI Tools', author: 'NeuroGrowth Inc', rating: 4.9, active: true, desc: 'Real-time meeting transcription, sentiment analysis, and auto-action extraction.' },
  { id: 'p2', name: 'Predictive Churn Engine', category: 'Analytics', author: 'NeuroGrowth Inc', rating: 5.0, active: true, desc: 'Machine learning model predicting customer turnover 90 days in advance.' },
  { id: 'p3', name: 'Auto-Enrichment Sync', category: 'Data', author: 'NeuroGrowth Inc', rating: 4.8, active: true, desc: 'Automatically fills missing CRM contact data using public metadata.' },
  { id: 'p4', name: 'Salesforce Connector', category: 'Integration', author: 'Community', rating: 4.5, active: false, desc: 'Two-way sync for legacy Salesforce objects to Neuro Nodes.' },
  { id: 'p5', name: 'AI Email Composer', category: 'AI Tools', author: 'NeuroGrowth Inc', rating: 4.9, active: true, desc: 'Context-aware email drafting agent connected directly to deal history.' },
  { id: 'p6', name: 'Zendesk Bridge', category: 'Support', author: 'Community', rating: 4.2, active: false, desc: 'Import support tickets into the Knowledge Graph.' },
];

export function Marketplace() {
  return (
    <div className="flex-1 w-full h-[100vh] flex flex-col pt-6 overflow-hidden bg-[#050505]">
      <header className="px-6 lg:px-8 mb-6 shrink-0 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
              <Blocks className="w-5 h-5" />
            </div>
            AI Plugin Marketplace
          </h1>
          <p className="text-sm text-gray-400 mt-1">Extend your organizational OS with powerful AI tools and connectors.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]">
          <PlusCircle className="w-4 h-4" /> Build Custom Plugin
        </button>
      </header>

      <div className="px-6 lg:px-8 mb-6">
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search plugins, AI models, and integrations..." 
              className="w-full bg-[#0A0A0A] border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'AI Tools', 'Integration', 'Data'].map(f => (
              <button key={f} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold rounded-lg transition-colors border border-white/5">
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 lg:px-8 pb-10 custom-scrollbar">
        <div className="mb-8">
           <h3 className="text-sm font-bold tracking-wider text-gray-500 uppercase mb-4 flex items-center gap-2">
             <Zap className="w-4 h-4 text-emerald-400" /> Installed Capabilities
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {plugins.filter(p => p.active).map(plugin => (
               <div key={plugin.id} className="glass p-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 flex flex-col group hover:border-indigo-500/40 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                     <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                       {plugin.category === 'AI Tools' ? <Zap className="w-5 h-5 text-indigo-400" /> : <Blocks className="w-5 h-5 text-indigo-400" />}
                     </div>
                     <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase flex items-center gap-1">
                       <CheckCircle2 className="w-3 h-3" /> Active
                     </span>
                  </div>
                  <h4 className="text-white font-semibold mb-1 group-hover:text-indigo-300 transition-colors">{plugin.name}</h4>
                  <p className="text-xs text-gray-400 mb-4 flex-1 leading-relaxed">{plugin.desc}</p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-w-[1px] border-indigo-500/10">
                     <span className="text-[10px] text-gray-500 font-medium">By {plugin.author}</span>
                     <button className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider hover:text-indigo-300 flex items-center gap-1">
                       Configure <ArrowRight className="w-3 h-3" />
                     </button>
                  </div>
               </div>
             ))}
           </div>
        </div>

        <div>
           <h3 className="text-sm font-bold tracking-wider text-gray-500 uppercase mb-4">Recommended Ecosystem</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {plugins.filter(p => !p.active).map(plugin => (
               <div key={plugin.id} className="glass p-5 rounded-2xl border border-white/5 bg-[#0A0A0A] flex flex-col group hover:border-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                     <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                       <Blocks className="w-5 h-5 text-gray-400" />
                     </div>
                     <div className="flex items-center gap-1 text-[10px] text-amber-400 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded">
                       <Star className="w-3 h-3 fill-amber-400" /> {plugin.rating}
                     </div>
                  </div>
                  <h4 className="text-gray-200 font-semibold mb-1 group-hover:text-white transition-colors">{plugin.name}</h4>
                  <p className="text-xs text-gray-500 mb-4 flex-1 leading-relaxed">{plugin.desc}</p>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                     <span className="text-[10px] text-gray-500 font-medium">By {plugin.author}</span>
                     <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-lg transition-colors border border-white/10">
                       Install
                     </button>
                  </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
}
