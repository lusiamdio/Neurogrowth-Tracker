import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Zap, Activity, SkipForward, Ban, CheckCircle2, AlertTriangle, PlayCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export function AutoExecute() {
  const [automationMode, setAutomationMode] = useState<'suggest' | 'copilot' | 'auto'>('copilot');

  const actionFeed = [
    { id: 1, type: 'critical', desc: 'Deadline optimized for "Auth Integration" to prevent cascade failure.', timestamp: 'Just now', auto: true },
    { id: 2, type: 'actionable', desc: 'Reassign 3 overloaded tasks from Sarah to Jordan?', timestamp: '2m ago', auto: false, context: 'Sarah 130% capacity, Jordan 60% capacity.' },
    { id: 3, type: 'success', desc: 'Backlog prioritized based on live Q3 OKRs.', timestamp: '15m ago', auto: true },
    { id: 4, type: 'actionable', desc: 'Provision 2 extra cloud staging environments for load test?', timestamp: '45m ago', auto: false, context: 'Test failure probability high.' },
  ];

  return (
    <div className="flex-1 p-6 lg:p-8 overflow-y-auto w-full h-[100vh] flex flex-col">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
              <Cpu className="w-5 h-5" />
            </div>
            Autonomous Execution Engine
          </h1>
          <p className="text-sm text-gray-400 mt-1">AI that acts like an operations manager</p>
        </div>
        
        <div className="flex items-center gap-2 p-1 border border-white/10 rounded-xl bg-black/20">
          <button 
            onClick={() => setAutomationMode('suggest')}
            className={cn("px-4 py-2 rounded-lg text-xs font-semibold transition-all", automationMode === 'suggest' ? "bg-white/10 text-white" : "text-gray-500")}
          >
            Suggest Only
          </button>
          <button 
            onClick={() => setAutomationMode('copilot')}
            className={cn("px-4 py-2 rounded-lg text-xs font-semibold transition-all", automationMode === 'copilot' ? "bg-purple-500/20 text-purple-400" : "text-gray-500")}
          >
            Assist Mode
          </button>
          <button 
            onClick={() => setAutomationMode('auto')}
            className={cn("px-4 py-2 rounded-lg text-xs font-bold transition-all", automationMode === 'auto' ? "bg-rose-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.3)]" : "text-gray-500")}
          >
            Auto-Execute
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Active Engine State */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <div className="glass rounded-2xl border border-white/5 p-6 flex flex-col items-center justify-center relative overflow-hidden flex-1">
             {automationMode === 'auto' && <div className="absolute inset-0 bg-rose-500/5 animate-pulse rounded-2xl" />}
             
             <div className="relative">
               <div className={cn(
                 "w-32 h-32 rounded-full border-4 flex items-center justify-center transition-all duration-500",
                 automationMode === 'suggest' ? "border-gray-600 bg-gray-900" :
                 automationMode === 'copilot' ? "border-purple-500/50 bg-purple-900/20" :
                 "border-rose-500 bg-rose-900/20 shadow-[0_0_30px_rgba(244,63,94,0.5)]"
               )}>
                 <Cpu className={cn(
                   "w-12 h-12 transition-all duration-500",
                   automationMode === 'suggest' ? "text-gray-500" :
                   automationMode === 'copilot' ? "text-purple-400" :
                   "text-rose-400 animate-pulse"
                 )} />
               </div>
               
               {/* Orbital rings */}
               <div className={cn(
                 "absolute inset-[-20%] rounded-full border border-dashed transition-all duration-1000",
                 automationMode === 'suggest' ? "border-white/10 opacity-50" :
                 automationMode === 'copilot' ? "border-purple-500/30 animate-[spin_10s_linear_infinite]" :
                 "border-rose-500/50 animate-[spin_3s_linear_infinite]"
               )} />
             </div>

             <h3 className="mt-8 text-xl font-bold text-white text-center">
               {automationMode === 'suggest' && "Engine Idling"}
               {automationMode === 'copilot' && "Co-Pilot Active"}
               {automationMode === 'auto' && "Autonomous Override"}
             </h3>
             <p className="text-sm text-gray-400 text-center mt-2 max-w-[250px]">
               {automationMode === 'suggest' && "AI will only suggest actions. Nothing happens automatically."}
               {automationMode === 'copilot' && "AI prepares optimizations and waits for your 1-click approvals."}
               {automationMode === 'auto' && "AI is automatically resolving bottlenecks and applying fixes within safe bounds."}
             </p>
          </div>

          <div className="glass p-5 rounded-2xl border border-white/5">
             <div className="text-xs uppercase font-bold tracking-wider text-gray-500 mb-4">Safety Protocols</div>
             <div className="space-y-3">
               <div className="flex items-center justify-between">
                 <span className="text-sm text-gray-300 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Rolling Backups</span>
                 <span className="text-xs text-white px-2 py-1 bg-white/10 rounded">ON</span>
               </div>
               <div className="flex items-center justify-between">
                 <span className="text-sm text-gray-300 flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Budget Overrides</span>
                 <span className="text-xs text-rose-400 px-2 py-1 bg-rose-500/10 rounded font-bold">LOCKED</span>
               </div>
            </div>
          </div>
        </div>

        {/* Action Feed */}
        <div className="lg:col-span-2 glass rounded-2xl border border-white/5 p-6 flex flex-col">
           <div className="flex items-center justify-between mb-6">
             <h3 className="text-lg font-semibold text-white flex items-center gap-2">
               Live Action Log
             </h3>
             <span className="text-xs text-emerald-400 flex items-center gap-1 font-mono"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> SYSTEM HEALTH: 99.8%</span>
           </div>

           <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
             <AnimatePresence>
               {actionFeed.map((action, i) => (
                 <motion.div 
                   key={action.id}
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className={cn(
                     "p-5 rounded-xl border relative overflow-hidden group",
                     action.type === 'actionable' ? "bg-indigo-500/10 border-indigo-500/20" :
                     "bg-white/5 border-white/5"
                   )}
                 >
                   <div className="flex items-start justify-between gap-4">
                     <div className="flex gap-3">
                       <div className="mt-0.5">
                         {action.auto ? <Zap className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-indigo-400" />}
                       </div>
                       <div>
                         <p className={cn("text-sm font-medium", action.type === 'actionable' ? "text-indigo-200" : "text-white")}>{action.desc}</p>
                         {action.context && <p className="text-xs text-indigo-300/60 mt-1">{action.context}</p>}
                         <div className="flex items-center gap-3 mt-2">
                            <span className="text-[10px] text-gray-500">{action.timestamp}</span>
                            {action.auto && <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-400">AUTO-EXECUTED</span>}
                         </div>
                       </div>
                     </div>

                     {action.type === 'actionable' && (
                       <div className="flex items-center gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                         <button className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-md text-xs font-semibold shadow-sm transition-colors flex items-center gap-1">
                           Approve
                         </button>
                         <button className="px-3 py-1.5 bg-black/20 hover:bg-white/10 text-gray-400 hover:text-white rounded-md text-xs font-semibold transition-colors flex items-center gap-1">
                           Reject
                         </button>
                       </div>
                     )}
                     
                     {action.auto && (
                        <button className="text-[10px] text-gray-500 hover:text-white underline underline-offset-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          Undo Action
                        </button>
                     )}
                   </div>
                 </motion.div>
               ))}
             </AnimatePresence>
           </div>
        </div>

      </div>
    </div>
  );
}
