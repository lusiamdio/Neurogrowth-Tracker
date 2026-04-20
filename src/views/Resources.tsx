import { useState } from 'react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Activity, BrainCircuit, ShieldAlert, Cpu, HeartPulse, Sparkles, 
  Search, Filter, Plus, UserPlus, ArrowRightLeft, Target, 
  BarChart4, CalendarClock, ChevronDown, CheckCircle2, AlertTriangle, Briefcase, Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip, BarChart, Bar, Cell } from 'recharts';

const mockWorkloadData = [
  { name: 'Mon', dev: 85, design: 60, marketing: 40 },
  { name: 'Tue', dev: 90, design: 75, marketing: 45 },
  { name: 'Wed', dev: 110, design: 85, marketing: 50 },
  { name: 'Thu', dev: 105, design: 90, marketing: 60 },
  { name: 'Fri', dev: 95, design: 80, marketing: 55 },
];

export function Resources() {
  const { members } = useStore();
  const [activeTab, setActiveTab] = useState<'command-center' | 'profiles' | 'allocation' | 'workload' | 'simulation' | 'marketplace'>('command-center');

  return (
    <div className="flex-1 flex flex-col h-[100vh] w-full bg-[#050505] overflow-hidden">
      
      {/* 🟩 HEADER (Resource Command Center) */}
      <header className="px-6 lg:px-8 py-6 border-b border-white/5 shrink-0 bg-[#0A0A0A]/80 backdrop-blur-md z-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <Users className="w-6 h-6 text-indigo-400" />
                Resource OS
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                🟢 Optimal Capacity
              </span>
            </div>
            <p className="text-sm text-gray-400">Intelligence Layer for People, Time, Skills, and Capacity.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search resources, skills..." 
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50 transition-colors shadow-inner"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold transition-all shadow-lg flex-1 md:flex-none justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              <UserPlus className="w-4 h-4" /> Add Talent
            </button>
          </div>
        </div>
      </header>

      {/* 🧭 NAVIGATION TABS */}
      <div className="flex items-center gap-1.5 border-b border-white/5 px-6 lg:px-8 py-2 bg-[#080808] shrink-0 sticky top-0 z-10 overflow-x-auto custom-scrollbar">
        {[
          { id: 'command-center', label: 'Command Center' },
          { id: 'profiles', label: 'Resource Profiles' },
          { id: 'allocation', label: 'AI Allocation' },
          { id: 'workload', label: 'Workload & Burnout' },
          { id: 'simulation', label: 'Simulation Lab' },
          { id: 'marketplace', label: 'Marketplace' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap",
              activeTab === tab.id 
                ? "bg-white/10 text-white relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1/2 after:h-0.5 after:bg-indigo-500 after:rounded-t-full" 
                : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto w-full">
        {/* 🏠 COMMAND CENTER */}
        {activeTab === 'command-center' && (
          <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
            
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <Activity className="w-4 h-4 text-emerald-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Capacity Utilization</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2">
                   <span className="text-3xl font-black text-white">82%</span>
                   <span className="text-xs text-emerald-400 font-medium mb-1 drop-shadow-sm">Optimal</span>
                 </div>
                 <div className="w-full bg-white/10 rounded-full h-1.5 mt-2">
                   <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '82%' }}></div>
                 </div>
               </div>

               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <Cpu className="w-4 h-4 text-indigo-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">AI Allocation Score</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2">
                   <span className="text-3xl font-black text-white">95%</span>
                   <span className="text-xs text-indigo-400 font-medium mb-1">Efficient</span>
                 </div>
                 <div className="w-full bg-white/10 rounded-full h-1.5 mt-2">
                   <div className="bg-indigo-500 h-1.5 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]" style={{ width: '95%' }}></div>
                 </div>
               </div>

               <div className="glass p-5 rounded-2xl border border-rose-500/20 bg-rose-500/5 flex flex-col justify-between relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 blur-2xl rounded-full"></div>
                 <div className="flex items-center gap-2 text-gray-400 mb-2 relative z-10">
                   <HeartPulse className="w-4 h-4 text-rose-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400">Burnout Risk Index</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2 relative z-10">
                   <span className="text-3xl font-black text-white">High</span>
                   <span className="text-xs text-rose-400 font-medium mb-1 flex items-center gap-1"><AlertTriangle className="w-3 h-3"/> 2 members</span>
                 </div>
                 <p className="text-[10px] text-gray-400 mt-2 relative z-10">AI detected fatigue patterns in backend team.</p>
               </div>

               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <Target className="w-4 h-4 text-amber-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Skill Coverage Map</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2">
                   <span className="text-3xl font-black text-white">2</span>
                   <span className="text-xs text-amber-400 font-medium mb-1">Skill Gaps</span>
                 </div>
                 <p className="text-[10px] text-gray-400 mt-2">Missing: React Native, DevOps (K8s)</p>
               </div>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               {/* Team Workload Timeline */}
               <div className="glass p-6 rounded-2xl border border-white/5 lg:col-span-2 flex flex-col">
                 <div className="flex items-center justify-between mb-6">
                   <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                     <BarChart4 className="w-4 h-4 text-indigo-400"/> Live Workload Heatmap
                   </h3>
                   <span className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-400">This Week</span>
                 </div>
                 <div className="flex-1 min-h-[250px] w-full">
                    <ResponsiveContainer width="100%" height={250}>
                      <AreaChart data={mockWorkloadData}>
                        <defs>
                          <linearGradient id="colorDev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#F43F5E" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorDesign" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'rgba(10, 10, 10, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff', fontSize: '12px' }}
                        />
                        <XAxis dataKey="name" stroke="#52525B" fontSize={12} tickLine={false} axisLine={false} />
                        <Area type="monotone" dataKey="dev" name="Engineering (Overloaded)" stroke="#F43F5E" strokeWidth={2} fillOpacity={1} fill="url(#colorDev)" />
                        <Area type="monotone" dataKey="design" name="Design (Optimal)" stroke="#6366F1" strokeWidth={2} fillOpacity={1} fill="url(#colorDesign)" />
                      </AreaChart>
                    </ResponsiveContainer>
                 </div>
               </div>

               {/* AI Action Panel */}
               <div className="glass p-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 relative overflow-hidden flex flex-col">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[40px] rounded-full"></div>
                 <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider mb-6 flex items-center gap-2 relative z-10">
                   <BrainCircuit className="w-4 h-4"/> AI Resource Actions
                 </h3>
                 <div className="space-y-4 relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                   <div className="p-4 bg-black/40 border border-indigo-500/30 rounded-xl flex flex-col gap-3 hover:bg-black/60 transition-colors">
                     <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-md bg-rose-500/20 text-rose-400 mt-0.5 border border-rose-500/20">
                          <HeartPulse className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white mb-1">Burnout Intervention</h4>
                          <p className="text-[10px] text-gray-400">Alex is at 110% capacity. Reassign 3 tasks to Jordan to balance load.</p>
                        </div>
                     </div>
                     <button className="w-full text-[10px] font-bold text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 px-3 py-2 rounded uppercase tracking-wider transition-colors border border-indigo-500/20">
                        Execute Auto-Balance
                     </button>
                   </div>
                   
                   <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex flex-col gap-3 hover:bg-black/60 transition-colors">
                     <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-md bg-emerald-500/20 text-emerald-400 mt-0.5 border border-emerald-500/20">
                          <Zap className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white mb-1">Optimal Assignment</h4>
                          <p className="text-[10px] text-gray-400">Assign "Payment Gateway" to Sarah. 98% skill match, 40% current capacity.</p>
                        </div>
                     </div>
                     <button className="w-full text-[10px] font-bold text-gray-300 bg-white/5 hover:bg-white/10 px-3 py-2 rounded uppercase tracking-wider transition-colors">
                        Approve Assignment
                     </button>
                   </div>
                 </div>
               </div>
             </div>
          </div>
        )}

        {/* 👥 RESOURCE PROFILES */}
        {activeTab === 'profiles' && (
          <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-400" /> Digital Twin Profiles
              </h2>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-xs font-medium text-gray-300 hover:bg-white/10">Engineering</button>
                <button className="px-3 py-1.5 bg-indigo-600 border border-indigo-500 rounded-md text-xs font-medium text-white shadow-[0_0_10px_rgba(99,102,241,0.3)] hover:bg-indigo-500 transition-colors">All Teams</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {members.map(member => (
                <div key={member.id} className="glass p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-all group flex flex-col relative overflow-hidden bg-[#0A0A0A]">
                  {member.workload > 95 && (
                    <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 blur-[40px] rounded-full pointer-events-none"></div>
                  )}
                  <div className="flex items-start justify-between mb-4 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-full border-2 border-white/10" />
                        <div className={cn(
                          "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#0A0A0A]",
                          member.workload > 95 ? "bg-rose-500" : member.workload < 50 ? "bg-amber-500" : "bg-emerald-500"
                        )}></div>
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm">{member.name}</h3>
                        <p className="text-[11px] text-gray-400">{member.role}</p>
                      </div>
                    </div>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border",
                      member.workload > 95 ? "bg-rose-500/10 text-rose-400 border-rose-500/20" : 
                      member.workload < 50 ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                    )}>
                      {member.workload}% Load
                    </span>
                  </div>

                  <div className="space-y-4 flex-1 relative z-10">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-2">Core Skills</p>
                      <div className="flex flex-wrap gap-1.5">
                        {member.skills.map((skill, i) => (
                           <span key={i} className="px-2 py-1 rounded bg-black/40 border border-white/5 text-[10px] text-gray-300">
                             {skill}
                           </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-0.5">Efficiency</p>
                        <p className="text-xs font-bold text-emerald-400">94% Score</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-0.5">Focus Hours</p>
                        <p className="text-xs font-bold text-white">Morning (9am-12pm)</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/5 bg-indigo-500/5 -mx-5 -mb-5 p-5 mt-2 rounded-b-2xl border-t-indigo-500/20">
                       <p className="text-[10px] text-indigo-400 uppercase tracking-wider font-bold mb-1.5 flex items-center gap-1"><BrainCircuit className="w-3 h-3"/> AI Insight</p>
                       <p className="text-[11px] text-gray-300 italic leading-relaxed">"Consistently delivers high-quality code. Watch for context-switching fatigue based on recent commit patterns."</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 🤖 OTHERS (Placeholders) */}
        {!['command-center', 'profiles'].includes(activeTab) && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center max-w-md mx-auto px-4">
             <div className="w-16 h-16 ai-gradient rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
                <BrainCircuit className="w-8 h-8 text-white" />
             </div>
             <h2 className="text-xl font-bold text-white mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Engine</h2>
             <p className="text-sm text-gray-400 mb-6 leading-relaxed">
               This deep module is actively processing background telemetry. As part of the MVP, detailed visualizations will be expanded here based on live data aggregation across the organization structure.
             </p>
             <button onClick={() => setActiveTab('command-center')} className="text-xs font-bold text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 px-4 py-2 rounded-lg uppercase tracking-wider transition-colors border border-indigo-500/20">
               Return to Command Center
             </button>
          </div>
        )}

      </div>
    </div>
  );
}
