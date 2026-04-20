import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  Map, 
  BarChart2, 
  Wrench, 
  Compass,
  CheckCheck,
  ChevronRight,
  MoreVertical,
  Play
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useStore } from '../store';

const modes = [
  { id: 'planner', label: 'Planner', icon: Map, desc: 'Create roadmaps and plans' },
  { id: 'analyst', label: 'Analyst', icon: BarChart2, desc: 'Find root causes & insights' },
  { id: 'builder', label: 'Builder', icon: Wrench, desc: 'Generate tasks & actions' },
  { id: 'predictor', label: 'Predictor', icon: Compass, desc: 'Forecast risks & outcomes' },
];

export function AIAssistantWorkspace() {
  const [activeMode, setActiveMode] = useState('planner');
  const [input, setInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'ai', text: 'Neuro AI initialized. What are we building or optimizing today?' }
  ]);
  const [actionPanelOpen, setActionPanelOpen] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    setChatHistory([...chatHistory, { role: 'user', text: input }]);
    setInput('');
    
    // Mock processing & structured output
    setTimeout(() => {
      setChatHistory(prev => [...prev, { 
        role: 'ai', 
        text: `Here is the structured output for your request in ${modes.find(m => m.id === activeMode)?.label} mode. I've prepared an execution plan.` 
      }]);
      setActionPanelOpen(true);
    }, 1200);
  };

  return (
    <div className="flex-1 w-full h-[100vh] flex flex-col overflow-hidden relative">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/10 blur-[100px] rounded-full" />
      </div>

      <header className="px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 z-10">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg ai-gradient flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            Neuro AI Workspace
          </h1>
          <p className="text-sm text-gray-400 mt-1">Autonomous Chief Operating Officer</p>
        </div>

        {/* Modes Toggle */}
        <div className="bg-black/20 border border-white/10 rounded-lg p-1 flex">
          {modes.map(mode => (
            <button
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                activeMode === mode.id 
                  ? "bg-white/10 text-white shadow-sm" 
                  : "text-gray-400 hover:text-gray-200"
              )}
            >
              <mode.icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{mode.label}</span>
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden z-10">
        
        {/* Chat / Command Column */}
        <div className={cn(
          "flex-1 flex flex-col h-full transition-all duration-300",
          actionPanelOpen ? "lg:border-r lg:border-white/5" : ""
        )}>
          
          <div className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-6">
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex gap-4 max-w-3xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border",
                  msg.role === 'ai' ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400" : "bg-white/5 border-white/10"
                )}>
                  {msg.role === 'ai' ? <Sparkles className="w-5 h-5" /> : <img src="https://i.pravatar.cc/150?u=admin" className="rounded-full" />}
                </div>
                <div className={cn(
                  "px-5 py-3.5 rounded-2xl text-sm leading-relaxed",
                  msg.role === 'user' 
                    ? "bg-[#6366F1] text-white rounded-tr-sm" 
                    : "glass border border-white/5 rounded-tl-sm text-gray-200"
                )}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-6 lg:p-8 pt-0">
            <div className="relative max-w-4xl mx-auto">
              <textarea 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder="Command Neuro AI..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-5 pr-14 py-4 text-sm text-white focus:outline-none focus:border-indigo-500/50 resize-none min-h-[60px]"
                rows={1}
              />
              <button 
                onClick={handleSend}
                className="absolute right-3 bottom-3 w-10 h-10 bg-[#6366F1] hover:bg-[#A855F7] rounded-xl flex items-center justify-center transition-colors disabled:opacity-50 shadow-lg shadow-indigo-500/20"
                disabled={!input.trim()}
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Panel / Output Panel */}
        {actionPanelOpen && (
          <div className="w-full lg:w-[450px] bg-black/20 h-full border-l border-white/5 overflow-y-auto hidden lg:flex flex-col p-6 glass">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-semibold tracking-wider text-gray-400 uppercase">Structured Output</h3>
              <button onClick={() => setActionPanelOpen(false)} className="text-gray-500 hover:text-white">✕</button>
            </div>

            <div className="flex-1 space-y-4">
              <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5">
                <h4 className="text-rose-400 text-sm font-medium mb-1">Issue Identified</h4>
                <p className="text-rose-200/70 text-xs leading-relaxed">Backend bottleneck on 'Auth Integration'. Sarah Chen is overloaded by 35%.</p>
              </div>

              <div className="p-5 rounded-xl border border-white/10 bg-white/5">
                <h4 className="text-white text-sm font-medium mb-3 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-indigo-400" />
                  Proposed Plan
                </h4>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-2 text-xs text-gray-300">
                    <CheckCheck className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>Reassign "OAuth Connectors" task to Jordan Smith.</div>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-gray-300">
                    <CheckCheck className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div>Extend specific milestone deadline by 3 days.</div>
                  </div>
                </div>

                <button className="w-full py-2.5 bg-[#6366F1] hover:bg-indigo-500 text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <Play className="w-4 h-4" />
                  Apply Fix
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
