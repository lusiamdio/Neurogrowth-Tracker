import { useState } from 'react';
import { Sparkles, X, Send, Maximize2, Mic, Settings2, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store';
import { cn } from '../lib/utils';

export function AIAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat'|'notes'|'enrich'>('chat');
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi Alex! I noticed Sarah is overloaded by 35%. Want me to suggest resource reallocations?' }
  ]);
  const [input, setInput] = useState('');
  const { setCurrentView } = useStore();

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', text: input }]);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: 'I can help with that. Compiling intelligence from across the OS now...' 
      }]);
    }, 1000);
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Launch Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full ai-gradient shadow-[0_0_20px_rgba(99,102,241,0.5)] flex items-center justify-center hover:scale-105 transition-transform"
          >
            <Sparkles className="w-6 h-6 text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-80 sm:w-96 h-[550px] shadow-2xl overflow-hidden flex flex-col border border-indigo-500/30 rounded-2xl bg-[#050505]/95 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-[#0A0A0A] flex flex-col gap-3 shrink-0">
               <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                   <div className="w-8 h-8 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 shadow-inner">
                     <Sparkles className="w-4 h-4 text-indigo-400" />
                   </div>
                   <div>
                     <h3 className="text-sm font-bold text-white tracking-tight">Neuro Copilot</h3>
                     <p className="text-[10px] text-indigo-400 font-semibold uppercase tracking-wider">Global Assistant</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-2">
                   <button 
                     onClick={() => {
                       setIsOpen(false);
                       setCurrentView('ai-assistant');
                     }}
                     className="p-1.5 hover:bg-white/10 rounded-md text-gray-400 hover:text-white transition-colors"
                   >
                     <Maximize2 className="w-4 h-4" />
                   </button>
                   <button 
                     onClick={() => setIsOpen(false)}
                     className="p-1.5 hover:bg-white/10 rounded-md text-gray-400 hover:text-white border border-transparent hover:border-white/10 transition-colors bg-white/5"
                   >
                     <X className="w-4 h-4" />
                   </button>
                 </div>
               </div>

               {/* Inner Tabs for AI capability switching */}
               <div className="flex bg-[#050505] rounded-lg border border-white/5 p-1 w-full mt-2">
                 {['chat', 'notes', 'enrich'].map((tab) => (
                   <button 
                     key={tab}
                     onClick={() => setActiveTab(tab as any)}
                     className={cn(
                       "flex-1 text-[10px] font-bold uppercase tracking-wider py-1.5 rounded-md transition-colors",
                       activeTab === tab ? "bg-white/10 text-white" : "text-gray-500 hover:text-gray-300"
                     )}
                   >
                     {tab}
                   </button>
                 ))}
               </div>
            </div>

            {/* Content Area Based on Tab */}
            <div className="flex-1 flex flex-col overflow-hidden relative">
              
              {activeTab === 'chat' && (
                <>
                  <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 custom-scrollbar">
                    {messages.map((msg, idx) => (
                      <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center border ${
                          msg.role === 'ai' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' : 'bg-white/5 border-white/10'
                        }`}>
                          {msg.role === 'ai' ? <Sparkles className="w-4 h-4" /> : <img src="https://i.pravatar.cc/150?u=admin" className="rounded-full" />}
                        </div>
                        <div className={cn("px-4 py-2.5 rounded-2xl text-sm shadow-md",
                          msg.role === 'user' 
                            ? 'bg-[#6366F1] text-white rounded-tr-sm' 
                            : 'bg-[#0A0A0A] border border-white/5 rounded-tl-sm text-gray-200'
                        )}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-white/5 bg-[#080808]">
                    <div className="relative flex items-center bg-white/5 border border-white/10 rounded-xl px-2 py-1 focus-within:border-indigo-500/50 transition-colors">
                      <button className="p-2 text-gray-400 hover:text-white">
                        <Mic className="w-4 h-4" />
                      </button>
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Message AI Copilot..."
                        className="w-full bg-transparent pl-2 pr-2 py-2 text-xs text-white outline-none"
                      />
                      <button 
                        onClick={handleSend}
                        className={cn("w-8 h-8 flex items-center justify-center rounded-lg transition-colors",
                           input.trim() ? "bg-indigo-600 text-white hover:bg-indigo-500" : "bg-white/5 text-gray-500"
                        )}
                        disabled={!input.trim()}
                      >
                        <Send className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'notes' && (
                <div className="flex-1 p-5 overflow-y-auto custom-scrollbar flex flex-col h-full bg-transparent">
                  <div className="text-center mb-6 mt-4">
                    <div className="w-12 h-12 rounded-full border border-rose-500/30 bg-rose-500/10 flex items-center justify-center mx-auto mb-3 animate-pulse">
                      <Mic className="w-5 h-5 text-rose-400" />
                    </div>
                    <h4 className="text-sm font-bold text-white mb-1">AI Notetaker Active</h4>
                    <p className="text-xs text-gray-400">Listening to system mic context...</p>
                  </div>
                  <div className="p-3 bg-white/5 border border-white/5 rounded-xl flex-1 mb-4 flex items-center justify-center">
                     <p className="text-xs text-gray-300 italic text-center px-4">"So we need to push the API endpoints to AWS by Tuesday..."</p>
                  </div>
                  <button className="w-full py-3 bg-[#0A0A0A] border border-white/10 hover:bg-white/5 text-white text-xs font-semibold rounded-lg flex justify-center items-center gap-2 transition-colors">
                    <Settings2 className="w-4 h-4" /> Context Settings
                  </button>
                </div>
              )}

              {activeTab === 'enrich' && (
                <div className="flex-1 p-5 overflow-y-auto custom-scrollbar h-full flex flex-col bg-transparent">
                  <h4 className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4" /> Data Enrichment
                  </h4>
                  <p className="text-xs text-gray-400 mb-6 border-b border-white/5 pb-4">Neuro AI constantly scans public databases to automatically fill missing CRM gaps.</p>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-xl relative overflow-hidden group hover:bg-indigo-500/10 cursor-pointer transition-colors backdrop-blur-sm">
                      <div className="flex justify-between items-start mb-2">
                         <span className="text-xs font-bold text-white">Wayne Enterprises</span>
                         <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded uppercase font-bold">New Data</span>
                      </div>
                      <p className="text-xs text-gray-300 mb-3 opacity-80">Found 3 missing emails for procurement team on LinkedIn.</p>
                      <button className="text-[10px] text-indigo-400 font-bold uppercase transition-colors group-hover:text-indigo-300">Auto-fill CRM &rarr;</button>
                    </div>

                    <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl relative overflow-hidden group hover:bg-amber-500/10 cursor-pointer transition-colors backdrop-blur-sm">
                      <div className="flex justify-between items-start mb-2">
                         <span className="text-xs font-bold text-white">Acme Corp</span>
                         <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded uppercase font-bold">Alert</span>
                      </div>
                      <p className="text-xs text-gray-300 mb-3 opacity-80">Predictive Churn Model indicates 60% probability of leaving this month.</p>
                      <button className="text-[10px] text-amber-400 font-bold uppercase transition-colors group-hover:text-amber-300">Generate Outreach &rarr;</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
