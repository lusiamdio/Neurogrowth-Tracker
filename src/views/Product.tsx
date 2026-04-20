import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Layers, MessageSquare, TrendingUp, Search, Plus, BookOpen,
  Filter, BrainCircuit, Rocket, Target, PieChart, FlaskConical, TerminalSquare,
  ShieldAlert, UserCheck, ChevronRight, Activity, Cpu, Network, Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const mockProductVelocity = [
  { name: 'W1', value: 40 },
  { name: 'W2', value: 30 },
  { name: 'W3', value: 65 },
  { name: 'W4', value: 45 },
  { name: 'W5', value: 80 },
  { name: 'W6', value: 55 },
  { name: 'W7', value: 90 },
];

export function Product() {
  const [activeTab, setActiveTab] = useState<'command'|'vision'|'roadmap'|'ideation'|'prd'|'users'|'experiments'>('command');

  return (
    <div className="flex-1 flex flex-col h-[100vh] w-full bg-[#050505] overflow-hidden">
      
      {/* 🟩 HEADER (Product Operating System) */}
      <header className="px-6 lg:px-8 py-6 border-b border-white/5 shrink-0 bg-[#0A0A0A]/80 backdrop-blur-md z-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <Layers className="w-6 h-6 text-fuchsia-400" />
                Product OS
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                🟢 System Healthy
              </span>
            </div>
            <p className="text-sm text-gray-400">Single source of truth for strategy, execution, and performance.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search specs, ideas, feedback..." 
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-fuchsia-500/50 transition-colors shadow-inner"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-lg text-sm font-semibold transition-all shadow-[0_0_15px_rgba(217,70,239,0.3)] flex-1 md:flex-none justify-center">
              <Plus className="w-4 h-4" /> New Initiative
            </button>
          </div>
        </div>
      </header>

      {/* 🧭 NAVIGATION TABS */}
      <div className="flex items-center gap-1.5 border-b border-white/5 px-6 lg:px-8 py-2 bg-[#080808] shrink-0 sticky top-0 z-10 overflow-x-auto custom-scrollbar">
        {[
          { id: 'command', label: 'Command Center' },
          { id: 'vision', label: 'Strategy & Vision' },
          { id: 'roadmap', label: 'Living Roadmap' },
          { id: 'ideation', label: 'Ideation Lab' },
          { id: 'prd', label: 'PRD Engine' },
          { id: 'users', label: 'User Intel' },
          { id: 'experiments', label: 'Experiments' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap",
              activeTab === tab.id 
                ? "bg-white/10 text-white relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1/2 after:h-0.5 after:bg-fuchsia-500 after:rounded-t-full" 
                : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto w-full">
        {/* 🏠 COMMAND CENTER (Core Brain) */}
        {activeTab === 'command' && (
          <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
            
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <Activity className="w-4 h-4 text-emerald-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Product Health Score</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2">
                   <span className="text-3xl font-black text-white">94%</span>
                   <span className="text-xs text-emerald-400 font-medium mb-1 drop-shadow-sm">+2% vs last week</span>
                 </div>
                 <div className="w-full bg-white/10 rounded-full h-1.5 mt-2">
                   <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '94%' }}></div>
                 </div>
               </div>

               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <Rocket className="w-4 h-4 text-fuchsia-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Launch Readiness</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2">
                   <span className="text-3xl font-black text-white">4</span>
                   <span className="text-xs text-fuchsia-400 font-medium mb-1">Features in staging</span>
                 </div>
                 <div className="w-full bg-white/10 rounded-full h-1.5 mt-2">
                   <div className="bg-fuchsia-500 h-1.5 rounded-full shadow-[0_0_8px_rgba(217,70,239,0.5)]" style={{ width: '80%' }}></div>
                 </div>
               </div>

               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <FlaskConical className="w-4 h-4 text-cyan-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Ideation Pipeline</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2">
                   <span className="text-3xl font-black text-white">12</span>
                   <span className="text-xs text-cyan-400 font-medium mb-1 flex items-center gap-1">Validated ideas</span>
                 </div>
                 <p className="text-[10px] text-gray-400 mt-2">3 pending AI strategic scoring.</p>
               </div>

               <div className="glass p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 flex flex-col justify-between relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 blur-2xl rounded-full"></div>
                 <div className="flex items-center gap-2 text-gray-400 mb-2 relative z-10">
                   <ShieldAlert className="w-4 h-4 text-amber-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">AI Sentinel</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2 relative z-10">
                   <span className="text-xl font-bold text-white">1 Risk Alert</span>
                 </div>
                 <p className="text-[10px] text-gray-400 mt-2 relative z-10">Dependency clash detected on upcoming Mobile 2.0 release.</p>
               </div>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               {/* Product Velocity Tracking */}
               <div className="glass p-6 rounded-2xl border border-white/5 lg:col-span-2 flex flex-col">
                 <div className="flex items-center justify-between mb-6">
                   <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                     <TrendingUp className="w-4 h-4 text-fuchsia-400"/> Execution Velocity
                   </h3>
                   <span className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-400">Quarterly Curve</span>
                 </div>
                 <div className="flex-1 min-h-[250px] w-full">
                    <ResponsiveContainer width="100%" height={250}>
                      <AreaChart data={mockProductVelocity}>
                        <defs>
                          <linearGradient id="colorVel" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#D946EF" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#D946EF" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'rgba(10, 10, 10, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff', fontSize: '12px' }}
                        />
                        <XAxis dataKey="name" stroke="#52525B" fontSize={12} tickLine={false} axisLine={false} />
                        <Area type="monotone" dataKey="value" name="Features Shipped" stroke="#D946EF" strokeWidth={3} fillOpacity={1} fill="url(#colorVel)" />
                      </AreaChart>
                    </ResponsiveContainer>
                 </div>
               </div>

               {/* Executive Copilot Panel */}
               <div className="glass p-6 rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/5 relative overflow-hidden flex flex-col">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/10 blur-[40px] rounded-full"></div>
                 <h3 className="text-sm font-bold text-fuchsia-400 uppercase tracking-wider mb-6 flex items-center gap-2 relative z-10">
                   <BrainCircuit className="w-4 h-4"/> Strategy Copilot
                 </h3>
                 <div className="space-y-4 relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                   
                   <div className="p-4 bg-black/40 border border-fuchsia-500/30 rounded-xl flex flex-col gap-3 hover:bg-black/60 transition-colors">
                     <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-md bg-cyan-500/20 text-cyan-400 mt-0.5 border border-cyan-500/20">
                          <Network className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white mb-1">Knowledge Graph Insight</h4>
                          <p className="text-[10px] text-gray-400 leading-relaxed">Cross-referencing Zendesk tickets reveals a 40% surge in "Auth Errors". Suggesting immediate prioritization of SSO Epic.</p>
                        </div>
                     </div>
                     <button className="w-full text-[10px] font-bold text-fuchsia-400 bg-fuchsia-500/10 hover:bg-fuchsia-500/20 px-3 py-2 rounded uppercase tracking-wider transition-colors border border-fuchsia-500/20">
                        Create Auto-PRD for Fast-Follow
                     </button>
                   </div>
                   
                   <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex flex-col gap-3 hover:bg-black/60 transition-colors">
                     <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-md bg-amber-500/20 text-amber-400 mt-0.5 border border-amber-500/20">
                          <Zap className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white mb-1">Roadmap Drift Check</h4>
                          <p className="text-[10px] text-gray-400 leading-relaxed">"Q3 Enterprise Security Audit" trailing 12% behind baseline. Simulation suggests a 1-week launch delay.</p>
                        </div>
                     </div>
                   </div>

                 </div>
               </div>
             </div>
          </div>
        )}

        {/* 🗺️ LIVING ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                 <h2 className="text-lg font-bold text-white flex items-center gap-2">
                   <Target className="w-5 h-5 text-fuchsia-400" /> Dynamic Map & Dependencies
                 </h2>
                 <p className="text-xs text-gray-400 mt-1">AI-assisted timeline optimizing for market impact and velocity.</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-xs font-medium text-gray-300 hover:bg-white/10">Month</button>
                <button className="px-3 py-1.5 bg-fuchsia-600 border border-fuchsia-500 rounded-md text-xs font-medium text-white shadow-[0_0_10px_rgba(217,70,239,0.3)]">Quarter</button>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden bg-[#0A0A0A] min-h-[400px]">
               {/* Timeline Mock */}
               <div className="flex border-b border-white/10 pb-2 mb-4 text-[10px] font-bold tracking-wider text-gray-500 uppercase">
                  <div className="w-[30%]">Initiative</div>
                  <div className="w-[20%] text-center">October</div>
                  <div className="w-[20%] text-center">November</div>
                  <div className="w-[20%] text-center border-l border-fuchsia-500/30 text-fuchsia-400 bg-fuchsia-500/5">December (Active)</div>
                  <div className="w-[10%] text-center">January</div>
               </div>

               <div className="space-y-4">
                  {/* Item 1 */}
                  <div className="flex items-center">
                     <div className="w-[30%] pr-4">
                        <h4 className="text-sm font-bold text-white">App Ecosystem v2</h4>
                        <p className="text-[10px] text-gray-500">Core expansion goal</p>
                     </div>
                     <div className="w-[70%] relative h-8 bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <div className="absolute left-[10%] right-[30%] top-0 bottom-0 bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full flex items-center px-4">
                           <span className="text-[10px] font-bold text-white">In Development</span>
                        </div>
                     </div>
                  </div>

                  {/* Item 2 */}
                  <div className="flex items-center">
                     <div className="w-[30%] pr-4">
                        <h4 className="text-sm font-bold text-white">AI Resource Engine</h4>
                        <p className="text-[10px] text-gray-500">Predictive modeling</p>
                     </div>
                     <div className="w-[70%] relative h-8 bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <div className="absolute left-[40%] right-[10%] top-0 bottom-0 bg-gradient-to-r from-fuchsia-500 to-fuchsia-400 rounded-full flex items-center px-4 shadow-[0_0_10px_rgba(217,70,239,0.3)] border border-fuchsia-300/50">
                           <span className="text-[10px] font-bold text-white flex items-center gap-2"><Sparkles className="w-3 h-3"/> Active Phase</span>
                        </div>
                     </div>
                  </div>

                  {/* Item 3 */}
                  <div className="flex items-center opacity-50">
                     <div className="w-[30%] pr-4">
                        <h4 className="text-sm font-bold text-white">Billing Migration</h4>
                        <p className="text-[10px] text-gray-500">Stripe Integration</p>
                     </div>
                     <div className="w-[70%] relative h-8 bg-white/5 rounded-full overflow-hidden border border-white/5 border-dashed">
                        <div className="absolute left-[70%] right-[5%] top-0 bottom-0 bg-gray-500/40 rounded-full flex items-center px-4">
                           <span className="text-[10px] font-bold text-white">Planned</span>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Overlay AI Notification */}
               <div className="absolute bottom-6 right-6 p-4 glass bg-black/80 border border-amber-500/30 rounded-xl max-w-sm flex gap-3 shadow-2xl">
                  <Cpu className="w-8 h-8 text-amber-400 shrink-0"/>
                  <div>
                    <h4 className="text-xs font-bold text-white mb-1">Roadmap Optimizer</h4>
                    <p className="text-[10px] text-gray-300">Shifting "Billing Migration" to January increases AI Resource Engine delivery probability by 18%.</p>
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* 💡 IDEATION LAB */}
        {activeTab === 'ideation' && (
          <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
             <div className="flex items-center justify-between mb-6">
              <div>
                 <h2 className="text-lg font-bold text-white flex items-center gap-2">
                   <FlaskConical className="w-5 h-5 text-cyan-400" /> Innovation & Idea Portal
                 </h2>
                 <p className="text-xs text-gray-400 mt-1">Capture, AI-score, and funnel ideas directly into PRDs.</p>
              </div>
              <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold transition-all shadow-[0_0_15px_rgba(8,145,178,0.4)] flex items-center gap-2">
                <Plus className="w-3.5 h-3.5" /> Submit Idea
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {/* Idea Column 1 */}
               <div className="glass rounded-2xl border border-white/5 bg-[#080808] p-4 flex flex-col h-full">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">New Submissions</h3>
                  <div className="space-y-4">
                     <div className="bg-[#0A0A0A] p-4 rounded-xl border border-white/5 hover:border-cyan-500/30 transition-colors cursor-pointer group">
                        <div className="flex justify-between items-start mb-2">
                           <span className="text-[9px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">Scoring Pending</span>
                           <MessageSquare className="w-3.5 h-3.5 text-gray-500" />
                        </div>
                        <h4 className="text-sm font-bold text-white mb-1">Voice-to-Task Commands</h4>
                        <p className="text-xs text-gray-500 mb-3 line-clamp-2">Allow users to literally speak a task to the AI and have it auto-organize into Kanban.</p>
                        <div className="flex items-center gap-2 bg-black/40 p-2 rounded justify-center">
                           <BrainCircuit className="w-3.5 h-3.5 text-gray-400 animate-pulse"/>
                           <span className="text-[10px] font-mono text-gray-400">AI Impact Analysis running...</span>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Idea Column 2 */}
               <div className="glass rounded-2xl border border-white/5 bg-[#080808] p-4 flex flex-col h-full">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">Top AI Scored</h3>
                  <div className="space-y-4">
                     <div className="bg-[#0A0A0A] p-4 rounded-xl border border-emerald-500/20 transition-colors cursor-pointer relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 blur-xl rounded-full"></div>
                        <div className="flex justify-between items-start mb-2 relative z-10">
                           <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Validated</span>
                        </div>
                        <h4 className="text-sm font-bold text-white mb-1 relative z-10">Figma to React Component Bridge</h4>
                        <p className="text-xs text-gray-500 mb-3 line-clamp-2 relative z-10">Direct OS integration to pull design tokens directly into PRD specs automatically.</p>
                        
                        {/* AI Score Node */}
                        <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-2 relative z-10">
                           <div className="flex gap-3">
                              <div className="text-center">
                                 <p className="text-[9px] text-gray-500 uppercase tracking-widest">Impact</p>
                                 <p className="text-xs font-black text-white">HIGH</p>
                              </div>
                              <div className="text-center">
                                 <p className="text-[9px] text-gray-500 uppercase tracking-widest">Effort</p>
                                 <p className="text-xs font-black text-white">MED</p>
                              </div>
                           </div>
                           <div className="bg-emerald-500/20 p-1.5 rounded-lg flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                              <span className="text-xs font-black">98</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

                {/* Idea Column 3 */}
               <div className="glass rounded-2xl border border-white/5 bg-[#080808] p-4 flex flex-col h-full">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">Graduated to PRD</h3>
                  <div className="space-y-4 opacity-70">
                     <div className="bg-[#0A0A0A] p-4 rounded-xl border border-fuchsia-500/20">
                        <div className="flex justify-between items-start mb-2">
                           <span className="text-[9px] font-bold uppercase tracking-wider text-fuchsia-400 bg-fuchsia-500/10 px-2 py-0.5 rounded border border-fuchsia-500/20">In Definition phase</span>
                        </div>
                        <h4 className="text-sm font-bold text-white mb-1">Slack Notification Webhooks v2</h4>
                        <button className="mt-3 w-full text-[10px] font-bold text-gray-300 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded uppercase font-mono tracking-wider transition-colors flex items-center justify-center gap-2 border border-white/5">
                          <BookOpen className="w-3 h-3"/> Open PRD Engine
                        </button>
                     </div>
                  </div>
               </div>

            </div>
          </div>
        )}

        {/* 🤖 OTHERS (Placeholders) */}
        {!['command', 'roadmap', 'ideation'].includes(activeTab) && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center max-w-md mx-auto px-4">
             <div className="w-16 h-16 ai-gradient rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(217,70,239,0.2)]">
                <BrainCircuit className="w-8 h-8 text-white" />
             </div>
             <h2 className="text-xl font-bold text-white mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Engine</h2>
             <p className="text-sm text-gray-400 mb-6 leading-relaxed">
               This deeply specialized macro-view handles intense execution mapping for product flow. Active during advanced enterprise runtime modes outside the MVP OS scope.
             </p>
             <button onClick={() => setActiveTab('command')} className="text-xs font-bold text-fuchsia-400 bg-fuchsia-500/10 hover:bg-fuchsia-500/20 px-4 py-2 rounded-lg uppercase tracking-wider transition-colors border border-fuchsia-500/20">
               Return to Core Brain
             </button>
          </div>
        )}

      </div>
    </div>
  );
}
