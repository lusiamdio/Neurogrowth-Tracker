import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Megaphone, Activity, Target, BrainCircuit, ShieldAlert, Zap,
  Search, Plus, Filter, BarChart3, TrendingUp, Users, Cpu,
  FlaskConical, Workflow, Type, Network, DollarSign
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, BarChart, Bar, Cell } from 'recharts';

const mockFunnelConversion = [
  { name: 'Impressions', value: 125000 },
  { name: 'Visits', value: 45000 },
  { name: 'Leads', value: 8500 },
  { name: 'MQLs', value: 3200 },
  { name: 'SQLs', value: 1100 },
  { name: 'Closed', value: 450 },
];

export function MarketingSystem() {
  const [activeTab, setActiveTab] = useState<'command'|'architect'|'campaigns'|'copy'|'analytics'|'simulation'>('command');
  const [funnelPrompt, setFunnelPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <div className="flex-1 flex flex-col h-[100vh] w-full bg-[#050505] overflow-hidden">
      {/* 🟩 HEADER (Growth OS Command Center) */}
      <header className="px-6 lg:px-8 py-6 border-b border-white/5 shrink-0 bg-[#0A0A0A]/80 backdrop-blur-md z-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <Megaphone className="w-6 h-6 text-rose-400" />
                Growth OS
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                🟢 Engine Operating
              </span>
            </div>
            <p className="text-sm text-gray-400">Autonomous growth engine for Funnels, AI Campaigns, and LTV Strategy.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search campaigns, funnels..." 
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-rose-500/50 transition-colors shadow-inner"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-sm font-semibold transition-all shadow-[0_0_15px_rgba(225,29,72,0.3)] flex-1 md:flex-none justify-center">
              <Plus className="w-4 h-4" /> New Campaign
            </button>
          </div>
        </div>
      </header>

      {/* 🧭 NAVIGATION TABS */}
      <div className="flex items-center gap-1.5 border-b border-white/5 px-6 lg:px-8 py-2 bg-[#080808] shrink-0 sticky top-0 z-10 overflow-x-auto custom-scrollbar">
        {[
          { id: 'command', label: 'Command Center' },
          { id: 'architect', label: 'Funnel Architect' },
          { id: 'campaigns', label: 'Campaign Engine' },
          { id: 'copy', label: 'AI Copy Studio' },
          { id: 'analytics', label: 'Conversion Intel' },
          { id: 'simulation', label: 'Funnel Simulation' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap",
              activeTab === tab.id 
                ? "bg-white/10 text-white relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1/2 after:h-0.5 after:bg-rose-500 after:rounded-t-full" 
                : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto w-full">
        {/* 🏠 COMMAND CENTER */}
        {activeTab === 'command' && (
          <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
             {/* Key Metrics */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <DollarSign className="w-4 h-4 text-emerald-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Attributed Revenue</h3>
                 </div>
                 <div className="flex items-end gap-2">
                   <span className="text-3xl font-black text-white">$1.8M</span>
                   <span className="text-xs text-emerald-400 font-medium mb-1">+22% MoM</span>
                 </div>
               </div>

               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <Activity className="w-4 h-4 text-indigo-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Blended CAC</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2">
                   <span className="text-3xl font-black text-white">$185</span>
                   <span className="text-xs text-indigo-400 font-medium mb-1 drop-shadow-sm">-5% vs target</span>
                 </div>
                 <div className="w-full bg-white/10 rounded-full h-1.5 mt-2">
                   <div className="bg-indigo-500 h-1.5 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]" style={{ width: '60%' }}></div>
                 </div>
               </div>

               <div className="glass p-5 rounded-2xl border border-rose-500/20 bg-rose-500/5 flex flex-col justify-between relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 blur-2xl rounded-full"></div>
                 <div className="flex items-center gap-2 text-gray-400 mb-2 relative z-10">
                   <Network className="w-4 h-4 text-rose-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400">Total Pipeline LTV</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2 relative z-10">
                   <span className="text-3xl font-black text-white">$4.5M</span>
                 </div>
                 <p className="text-[10px] text-gray-400 mt-2 relative z-10">Projected across active funnel cohorts.</p>
               </div>

               <div className="glass p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2 relative z-10">
                   <ShieldAlert className="w-4 h-4 text-amber-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">System Alerts</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2 relative z-10">
                   <span className="text-3xl font-black text-white">1</span>
                   <span className="text-xs text-amber-400 font-medium mb-1">Risk Detected</span>
                 </div>
                 <p className="text-[10px] text-gray-400 mt-2">15% conversion drop in Facebook Ad Funnel C.</p>
               </div>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               {/* Funnel Graph */}
               <div className="glass p-6 rounded-2xl border border-white/5 lg:col-span-2 flex flex-col">
                 <div className="flex items-center justify-between mb-6">
                   <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                     <TrendingUp className="w-4 h-4 text-rose-400"/> Global Conversion Flow
                   </h3>
                 </div>
                 <div className="flex-1 min-h-[250px] w-full">
                    <ResponsiveContainer width="100%" height={250}>
                      <AreaChart data={mockFunnelConversion}>
                        <defs>
                          <linearGradient id="colorFunnel" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#E11D48" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#E11D48" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'rgba(10, 10, 10, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff', fontSize: '12px' }}
                        />
                        <XAxis dataKey="name" stroke="#52525B" fontSize={12} tickLine={false} axisLine={false} />
                        <Area type="monotone" dataKey="value" name="Volume" stroke="#E11D48" strokeWidth={3} fillOpacity={1} fill="url(#colorFunnel)" />
                      </AreaChart>
                    </ResponsiveContainer>
                 </div>
               </div>

               {/* AI Decision Intelligence Panel */}
               <div className="glass p-6 rounded-2xl border border-rose-500/20 bg-rose-500/5 relative overflow-hidden flex flex-col">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 blur-[40px] rounded-full"></div>
                 <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider mb-6 flex items-center gap-2 relative z-10">
                   <BrainCircuit className="w-4 h-4"/> AI Decision Intelligence
                 </h3>
                 <div className="space-y-4 relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                   
                   <div className="p-4 bg-black/40 border border-white/5 hover:border-emerald-500/30 rounded-xl flex flex-col gap-3 transition-colors cursor-pointer group">
                     <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-md bg-emerald-500/20 text-emerald-400 mt-0.5 border border-emerald-500/20">
                          <TrendingUp className="w-4 h-4" />
                        </div>
                        <div>
                           <div className="flex justify-between items-start mb-1">
                             <h4 className="text-xs font-bold text-white">Scale Recommendation</h4>
                             <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20">High ROI</span>
                           </div>
                          <p className="text-[10px] text-gray-400 leading-relaxed">"SaaS Enterprise Cohort" funnel showing 3x LTV/CAC ratio. Suggesting +20% budget allocation to Top of Funnel.</p>
                        </div>
                     </div>
                     <button className="w-full text-[10px] font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-2 rounded uppercase tracking-wider transition-colors border border-emerald-500/20">
                        Execute Budget Shift
                     </button>
                   </div>
                   
                   <div className="p-4 bg-black/40 border border-white/5 hover:border-rose-500/30 rounded-xl flex flex-col gap-3 transition-colors cursor-pointer">
                     <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-md bg-rose-500/20 text-rose-400 mt-0.5 border border-rose-500/20">
                          <Zap className="w-4 h-4" />
                        </div>
                        <div>
                           <div className="flex justify-between items-start mb-1">
                             <h4 className="text-xs font-bold text-white">Friction Detected</h4>
                           </div>
                          <p className="text-[10px] text-gray-400 leading-relaxed">Users dropping at Signup Step 2 due to password logic. Auto-generating A/B test with Google Auth bypass.</p>
                        </div>
                     </div>
                   </div>

                 </div>
               </div>
             </div>
          </div>
        )}

        {/* 🏗️ FUNNEL ARCHITECT */}
        {activeTab === 'architect' && (
          <div className="p-6 lg:p-8 max-w-5xl mx-auto h-full flex flex-col">
             <div className="text-center mb-10">
               <div className="w-16 h-16 bg-gradient-to-tr from-rose-600 to-indigo-600 rounded-2xl flex flex-col items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(225,29,72,0.3)] border border-rose-500/30">
                  <Workflow className="w-8 h-8 text-white" />
               </div>
               <h2 className="text-2xl font-bold text-white mb-2">AI Funnel Architect</h2>
               <p className="text-gray-400 text-sm">Generate entire multi-step acquisition funnels using natural language and intent analysis.</p>
             </div>

             <div className="max-w-2xl mx-auto w-full mb-12 relative z-10">
                <div className="glass p-2 pl-4 rounded-full border border-white/10 bg-[#0A0A0A]/90 flex items-center shadow-2xl focus-within:border-rose-500/50 transition-colors">
                   <BrainCircuit className="w-5 h-5 text-rose-400 shrink-0" />
                   <input 
                      type="text" 
                      value={funnelPrompt}
                      onChange={(e) => setFunnelPrompt(e.target.value)}
                      placeholder="e.g., Build a B2B SaaS webinar funnel targeting European CTOs..."
                      className="w-full bg-transparent border-none text-sm text-white px-4 focus:outline-none placeholder:text-gray-600"
                   />
                   <button 
                      onClick={() => setIsGenerating(true)}
                      className="bg-rose-600 hover:bg-rose-500 text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 shadow-[0_0_15px_rgba(225,29,72,0.4)]"
                   >
                     {isGenerating ? 'Generating...' : 'Generate Funnel'}
                   </button>
                </div>
                {isGenerating && (
                   <p className="text-center text-[10px] text-rose-400 mt-4 animate-pulse font-mono tracking-wider">
                     AI IS STRUCTURING LANDING PAGES, COPY, AND EMAIL SEQUENCES...
                   </p>
                )}
             </div>

             <div className="flex-1 glass rounded-2xl border border-white/5 bg-[#080808]/50 p-8 flex items-center justify-center border-dashed relative">
                {/* Generated Mock Output */}
                {isGenerating ? (
                   <div className="w-full h-full flex flex-col items-center justify-center space-y-4">
                      <motion.div 
                         initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                         className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-xl w-full max-w-lg"
                      >
                         <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 border border-indigo-500/30 text-indigo-400 font-bold">1</div>
                         <div>
                            <h4 className="text-sm font-bold text-white">Traffic Engine (LinkedIn Ads)</h4>
                            <p className="text-[10px] text-gray-500">Auto-drafted 3 ad variants targeting engineering leadership.</p>
                         </div>
                      </motion.div>
                      <div className="w-0.5 h-6 bg-white/10"></div>

                      <motion.div 
                         initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}
                         className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-xl w-full max-w-lg"
                      >
                         <div className="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0 border border-rose-500/30 text-rose-400 font-bold">2</div>
                         <div>
                            <h4 className="text-sm font-bold text-white">Dynamic Registration Page</h4>
                            <p className="text-[10px] text-gray-500">A/B Testing headline variants based on corporate psychology.</p>
                         </div>
                      </motion.div>
                      <div className="w-0.5 h-6 bg-white/10"></div>

                      <motion.div 
                         initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.0 }}
                         className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-xl w-full max-w-lg"
                      >
                         <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30 text-emerald-400 font-bold">3</div>
                         <div>
                            <h4 className="text-sm font-bold text-white">Post-Webinar Omnichannel Drip</h4>
                            <p className="text-[10px] text-gray-500">7-day sequence across Email & SMS structured for high-ticket closing.</p>
                         </div>
                      </motion.div>
                   </div>
                ) : (
                   <div className="text-center opacity-50">
                      <Workflow className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                      <h3 className="text-gray-400 font-semibold">Visual Canvas Empty</h3>
                      <p className="text-xs text-gray-600 mt-1">Use the prompt bar above to let the AI architect your conversion flow.</p>
                   </div>
                )}
             </div>
          </div>
        )}

        {/* 🤖 OTHERS (Placeholders) */}
        {!['command', 'architect'].includes(activeTab) && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center max-w-md mx-auto px-4">
             <div className="w-16 h-16 ai-gradient rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(225,29,72,0.2)]">
                <BrainCircuit className="w-8 h-8 text-white" />
             </div>
             <h2 className="text-xl font-bold text-white mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Engine</h2>
             <p className="text-sm text-gray-400 mb-6 leading-relaxed">
               This deeply specialized component relies on live user telemetry and A/B tracking integrations. Full interactive views map directly to your live funnels upon real-time data sync.
             </p>
             <button onClick={() => setActiveTab('command')} className="text-xs font-bold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 px-4 py-2 rounded-lg uppercase tracking-wider transition-colors border border-rose-500/20">
               Return to Growth OS
             </button>
          </div>
        )}

      </div>
    </div>
  );
}
