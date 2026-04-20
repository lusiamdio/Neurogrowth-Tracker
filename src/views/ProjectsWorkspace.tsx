import { useState } from 'react';
import { useStore, type TaskStatus } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Filter, Plus, CalendarClock, MoreHorizontal, UserCircle, 
  Flag, BrainCircuit, Activity, Target, Zap, ShieldAlert, Cpu
} from 'lucide-react';
import { cn } from '../lib/utils';

const columns: { id: TaskStatus; label: string }[] = [
  { id: 'backlog', label: 'Backlog' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' }
];

export function ProjectsWorkspace() {
  const { tasks, projects, members } = useStore();
  const activeProject = projects[0];
  const [activeTab, setActiveTab] = useState<'overview' | 'execution' | 'intelligence'>('overview');

  const getAssignee = (id: string) => members.find(m => m.id === id);

  return (
    <div className="flex-1 overflow-y-auto w-full h-[100vh] flex flex-col bg-[#050505]">
      
      {/* 🟩 HEADER (Project Command Center) */}
      <header className="px-6 lg:px-8 py-6 border-b border-white/5 shrink-0 bg-[#0A0A0A]/80 backdrop-blur-md z-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <h1 className="text-2xl font-bold text-white tracking-tight">{activeProject.name}</h1>
              <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                🟢 On Track
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs">
               <div className="flex items-center gap-1.5 text-gray-400">
                 <CalendarClock className="w-3.5 h-3.5" /> Oct 1 → Dec 15
               </div>
               <div className="flex items-center gap-1.5 text-indigo-400 font-semibold bg-indigo-500/10 px-2 py-0.5 rounded">
                 <BrainCircuit className="w-3.5 h-3.5" /> AI Confidence: 92%
               </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2 mr-2 hidden sm:flex">
              {members.slice(0, 3).map((m, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0A0A0A] bg-indigo-900 flex items-center justify-center text-xs font-bold text-white z-10 overflow-hidden">
                   <img src={`https://i.pravatar.cc/150?u=${m.id}`} alt={m.name} />
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-[#0A0A0A] bg-white/10 flex items-center justify-center text-xs text-white z-0">
                +4
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold transition-all shadow-lg flex-1 md:flex-none justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              <Plus className="w-4 h-4" /> New Task
            </button>
          </div>
        </div>
      </header>

      {/* 🧭 NAVIGATION TABS */}
      <div className="flex items-center gap-1.5 border-b border-white/5 px-6 lg:px-8 py-2 bg-[#080808] shrink-0 sticky top-0 z-10 overflow-x-auto custom-scrollbar">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'execution', label: 'Execution (Tasks)' },
          { id: 'timeline', label: 'Timeline' },
          { id: 'resources', label: 'Resources' },
          { id: 'risks', label: 'Risks' },
          { id: 'intelligence', label: 'Intelligence Layer' },
          { id: 'simulation', label: 'Simulation (Digital Twin)' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap",
              activeTab === tab.id 
                ? "bg-white/10 text-white" 
                : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto w-full">
        {/* 🏠 OVERVIEW (PROJECT BRAIN) */}
        {activeTab === 'overview' && (
          <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               
               {/* Project Health */}
               <div className="glass p-6 rounded-2xl border border-white/5">
                 <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                   <Activity className="w-4 h-4 text-emerald-400" /> Project Health
                 </h3>
                 <div className="flex items-end gap-3 mb-4">
                   <span className="text-4xl font-black text-white">{activeProject.progress}%</span>
                 </div>
                 <div className="space-y-4">
                   <div>
                     <div className="flex justify-between text-xs mb-1 text-gray-400">
                       <span>Velocity</span>
                       <span className="text-white font-semibold">24 tasks/wk</span>
                     </div>
                     <div className="h-1.5 w-full bg-white/10 rounded-full">
                       <div className="h-full bg-emerald-500 w-[60%] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                     </div>
                   </div>
                   <div>
                     <div className="flex justify-between text-xs mb-1 text-gray-400">
                       <span>AI Success Probability</span>
                       <span className="text-indigo-400 font-semibold">92%</span>
                     </div>
                     <div className="h-1.5 w-full bg-white/10 rounded-full">
                       <div className="h-full bg-indigo-500 w-[92%] rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
                     </div>
                   </div>
                 </div>
               </div>

               {/* Goals Alignment */}
               <div className="glass p-6 rounded-2xl border border-white/5">
                 <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                   <Target className="w-4 h-4 text-amber-400" /> Goal Alignment
                 </h3>
                 <div className="space-y-4">
                   <div className="p-3 bg-[#0A0A0A] rounded-xl border border-white/5 hover:border-white/10 transition-colors cursor-pointer">
                     <p className="text-xs text-white font-semibold mb-1">Q3 Enterprise Launch</p>
                     <p className="text-[10px] text-gray-500 mb-2">Direct impact: High</p>
                     <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" /> 84% Aligned
                     </div>
                   </div>
                   <div className="p-3 bg-[#0A0A0A] rounded-xl border border-white/5 transition-colors cursor-pointer opacity-60 hover:opacity-100">
                     <p className="text-xs text-white font-semibold mb-1">Reduce Latency &lt;100ms</p>
                     <p className="text-[10px] text-gray-500 mb-2">Direct impact: Medium</p>
                     <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                        <Activity className="w-3.5 h-3.5" /> 45% Aligned
                     </div>
                   </div>
                 </div>
               </div>

               {/* AI Insights Feed */}
               <div className="glass p-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[40px] rounded-full"></div>
                 <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                   <Zap className="w-4 h-4" /> AI Insights Feed
                 </h3>
                 <div className="space-y-3 relative z-10">
                   <div className="p-3 bg-black/40 border border-white/5 rounded-xl cursor-default hover:bg-black/60 transition-colors">
                      <p className="text-[11px] text-gray-300"><span className="text-rose-400 font-bold">Predictive Risk:</span> Project likely to delay by 3 days due to "API Gateway" blocker.</p>
                   </div>
                   <div className="p-3 bg-black/40 border border-white/5 rounded-xl cursor-default hover:bg-black/60 transition-colors">
                      <p className="text-[11px] text-gray-300"><span className="text-emerald-400 font-bold">Optimization:</span> Reassign designer Sarah to "Figma Specs".</p>
                   </div>
                   <div className="p-3 bg-black/40 border border-white/5 rounded-xl cursor-default hover:bg-black/60 transition-colors">
                      <p className="text-[11px] text-gray-300"><span className="text-amber-400 font-bold">Dependency:</span> High-risk dependency detected on third-party auth provider.</p>
                   </div>
                 </div>
               </div>
             </div>
          </div>
        )}

        {/* ✅ EXECUTION (TASK ENGINE) */}
        {activeTab === 'execution' && (
          <div className="flex-1 flex gap-6 overflow-x-auto p-6 lg:p-8 custom-scrollbar h-full items-start">
            {columns.map(col => {
              const colTasks = tasks.filter(t => t.status === col.id);
              
              return (
                <div key={col.id} className="min-w-[320px] w-[320px] flex flex-col h-full bg-[#080808] border border-white/5 rounded-2xl overflow-hidden">
                  <div className="flex justify-between items-center mb-0 p-4 border-b border-white/5 bg-[#0A0A0A]">
                    <h3 className="font-bold text-sm text-gray-300 uppercase tracking-wider flex items-center gap-2">
                      {col.label}
                      <span className="bg-white/10 text-white text-xs px-2 py-0.5 rounded-full">{colTasks.length}</span>
                    </h3>
                    <button className="text-gray-500 hover:text-white transition-colors"><Plus className="w-4 h-4" /></button>
                  </div>

                  <div className="flex-1 space-y-3 custom-scrollbar p-3 overflow-y-auto">
                    {colTasks.map(task => {
                      const assignee = getAssignee(task.assignee);
                      return (
                        <motion.div
                          layoutId={task.id}
                          key={task.id}
                          className="glass rounded-xl p-4 cursor-grab active:cursor-grabbing border border-white/5 group hover:border-white/20 transition-colors bg-[#0D0D0D]"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span className={cn(
                              "px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border",
                              task.priority === 'high' ? "bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.1)]" :
                              task.priority === 'medium' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                              "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            )}>
                              {task.priority || 'medium'}
                            </span>
                            <button className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreHorizontal className="w-4 h-4" />
                            </button>
                          </div>

                          <h4 className="text-sm font-semibold text-white mb-2 leading-snug">{task.title}</h4>
                          
                          {/* AI Priority Scoring Highlight */}
                          {task.priority === 'high' && (
                             <div className="mb-4 text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-1 flex items-center justify-center rounded gap-1 font-semibold uppercase border border-indigo-500/20">
                               <Cpu className="w-3 h-3" /> AI Escalated
                             </div>
                          )}

                          <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                            <div className="flex items-center gap-2">
                              {assignee ? (
                                <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] text-white font-bold overflow-hidden border border-white/10">
                                   <img src={`https://i.pravatar.cc/150?u=${assignee.id}`} alt={assignee.name} />
                                </div>
                              ) : (
                                <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center border-dashed">
                                  <UserCircle className="w-4 h-4 text-gray-500" />
                                </div>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-gray-500">
                              <div className="flex items-center gap-1">
                                <Flag className="w-3 h-3" />
                                <span className="text-[10px] font-medium">{Math.floor(Math.random() * 5)} Sub</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 🧠 INTELLIGENCE (DECISION LAYER) */}
        {activeTab === 'intelligence' && (
          <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
             <div className="text-center mb-8">
               <div className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex flex-col items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                  <BrainCircuit className="w-8 h-8 text-white" />
               </div>
               <h2 className="text-2xl font-bold text-white mb-2">Decision Engine</h2>
               <p className="text-gray-400 text-sm">Predictive analytics and "Next best action" suggestions powered by OS telemetry.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass p-6 rounded-2xl border border-white/5 flex flex-col hover:border-white/10 transition-colors">
                   <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-4 flex items-center gap-2">
                     <Cpu className="w-4 h-4"/> Next Best Actions
                   </h3>
                   <div className="space-y-4 flex-1">
                     <div className="p-4 bg-white/5 rounded-xl border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-2"><ShieldAlert className="w-4 h-4 text-rose-400" /></div>
                        <h4 className="text-sm font-bold text-white mb-1 w-5/6">Increase API Server Allocation</h4>
                        <p className="text-xs text-gray-400 mb-3">Load testing predicts 98% utilization this weekend.</p>
                        <button className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 px-3 py-1.5 rounded uppercase transition-colors text-center w-full">
                          Execute Trade-off Analysis
                        </button>
                     </div>
                     <div className="p-4 bg-white/5 rounded-xl border border-white/10 relative overflow-hidden group opacity-70">
                        <h4 className="text-sm font-bold text-white mb-1 w-5/6">Sprint Priority Reshuffle</h4>
                        <p className="text-xs text-gray-400 mb-3">Front-end is pacing ahead of backend.</p>
                        <button className="text-[10px] font-bold text-gray-400 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded uppercase transition-colors text-center w-full">
                          Preview Reshuffle
                        </button>
                     </div>
                   </div>
                </div>

                <div className="glass p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5">
                   <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-4 flex items-center gap-2">
                     <Activity className="w-4 h-4"/> Predictive Yield
                   </h3>
                   <div className="flex-1 w-full min-h-[200px] mt-4 flex flex-col justify-center items-center">
                     <div className="text-center mb-6">
                        <div className="text-6xl font-black text-white mb-2 tracking-tighter drop-shadow-md">94%</div>
                        <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider">Target Reach Probability</p>
                     </div>
                     <p className="text-sm text-gray-400 text-center px-4 leading-relaxed">Based on historical Monte Carlo simulations of your team's velocity against the current scope curve.</p>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* Placeholders for isolated views */}
        {!['overview', 'execution', 'intelligence'].includes(activeTab) && (
          <div className="flex flex-col items-center justify-center h-[50vh] text-center max-w-md mx-auto px-4">
            <h2 className="text-xl font-bold text-white mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Module</h2>
            <p className="text-sm text-gray-500">
              This node exists within the Project Core structural model. Accessible directly via the Global Command Search or external sub-routines.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

function CheckCircle2(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>;
}
