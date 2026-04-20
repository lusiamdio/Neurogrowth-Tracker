import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, Activity, Target, BrainCircuit, Rocket, ShieldAlert, 
  Search, Plus, Filter, Phone, Mail, MessageSquare, TrendingUp,
  Cpu, Users, BarChart3, Zap, ChevronDown, CheckCircle2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, BarChart, Bar, Cell } from 'recharts';

const mockRevenueForecast = [
  { name: 'Jan', actual: 120, forecast: 120 },
  { name: 'Feb', actual: 150, forecast: 140 },
  { name: 'Mar', actual: 180, forecast: 170 },
  { name: 'Apr', actual: 220, forecast: 210 },
  { name: 'May', actual: null, forecast: 260 },
  { name: 'Jun', actual: null, forecast: 310 },
  { name: 'Jul', actual: null, forecast: 380 },
];

const mockPipeline = [
  { id: '1', name: 'Acme Corp Enterprise', value: '$120,000', stage: 'negotiation', prob: 85, aiScore: 92, risk: false },
  { id: '2', name: 'Stark Industries', value: '$250,000', stage: 'proposal', prob: 60, aiScore: 78, risk: true },
  { id: '3', name: 'Wayne Enterprises', value: '$85,000', stage: 'discovery', prob: 30, aiScore: 45, risk: false },
];

export function SalesCRM() {
  const [activeTab, setActiveTab] = useState<'command'|'leads'|'pipeline'|'omnichannel'|'analytics'|'simulation'>('command');

  return (
    <div className="flex-1 flex flex-col h-[100vh] w-full bg-[#050505] overflow-hidden">
      {/* 🟩 HEADER (Sales OS Command Center) */}
      <header className="px-6 lg:px-8 py-6 border-b border-white/5 shrink-0 bg-[#0A0A0A]/80 backdrop-blur-md z-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-emerald-400" />
                Sales OS
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                🟢 Revenue Engine Active
              </span>
            </div>
            <p className="text-sm text-gray-400">Intelligence Layer aligning Leads, Pipeline, and Revenue.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input 
                type="text" 
                placeholder="Search deals, accounts, leads..." 
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500/50 transition-colors shadow-inner"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-semibold transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] flex-1 md:flex-none justify-center">
              <Plus className="w-4 h-4" /> New Deal
            </button>
          </div>
        </div>
      </header>

      {/* 🧭 NAVIGATION TABS */}
      <div className="flex items-center gap-1.5 border-b border-white/5 px-6 lg:px-8 py-2 bg-[#080808] shrink-0 sticky top-0 z-10 overflow-x-auto custom-scrollbar">
        {[
          { id: 'command', label: 'Command Center' },
          { id: 'leads', label: 'Lead Intelligence' },
          { id: 'pipeline', label: 'Deal Pipeline' },
          { id: 'omnichannel', label: 'Omnichannel Hub' },
          { id: 'analytics', label: 'Forecasting' },
          { id: 'simulation', label: 'Digital Twin (Simulate)' }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap",
              activeTab === tab.id 
                ? "bg-white/10 text-white relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1/2 after:h-0.5 after:bg-emerald-500 after:rounded-t-full" 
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
                   <TrendingUp className="w-4 h-4 text-emerald-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Live Revenue (Q3)</h3>
                 </div>
                 <div className="flex items-end gap-2">
                   <span className="text-3xl font-black text-white">$4.2M</span>
                   <span className="text-xs text-emerald-400 font-medium mb-1">+14% vs Q2</span>
                 </div>
               </div>

               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <Target className="w-4 h-4 text-indigo-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Pipeline Health Score</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2">
                   <span className="text-3xl font-black text-white">88%</span>
                   <span className="text-xs text-indigo-400 font-medium mb-1 drop-shadow-sm">High Flow</span>
                 </div>
                 <div className="w-full bg-white/10 rounded-full h-1.5 mt-2">
                   <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: '88%' }}></div>
                 </div>
               </div>

               <div className="glass p-5 rounded-2xl border border-rose-500/20 bg-rose-500/5 flex flex-col justify-between relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 blur-2xl rounded-full"></div>
                 <div className="flex items-center gap-2 text-gray-400 mb-2 relative z-10">
                   <ShieldAlert className="w-4 h-4 text-rose-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400">Deals at Risk</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2 relative z-10">
                   <span className="text-3xl font-black text-white">3</span>
                   <span className="text-xs text-rose-400 font-medium mb-1">Stalled &gt; 14 days</span>
                 </div>
                 <p className="text-[10px] text-gray-400 mt-2 relative z-10">AI suggests manager intervention on Stark Industries.</p>
               </div>

               <div className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
                 <div className="flex items-center gap-2 text-gray-400 mb-2">
                   <Zap className="w-4 h-4 text-amber-400" />
                   <h3 className="text-xs font-bold uppercase tracking-wider">Sales Velocity</h3>
                 </div>
                 <div className="flex items-end gap-2 mb-2">
                   <span className="text-3xl font-black text-white">18 d</span>
                   <span className="text-xs text-amber-400 font-medium mb-1">Avg Time-to-Close</span>
                 </div>
                 <p className="text-[10px] text-gray-400 mt-2">Velocity improved by 12% via Auto-Outreach.</p>
               </div>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
               {/* Predictive Revenue Chart */}
               <div className="glass p-6 rounded-2xl border border-white/5 lg:col-span-2 flex flex-col">
                 <div className="flex items-center justify-between mb-6">
                   <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                     <BarChart3 className="w-4 h-4 text-emerald-400"/> Predictive Revenue Engine
                   </h3>
                 </div>
                 <div className="flex-1 min-h-[250px] w-full">
                    <ResponsiveContainer width="100%" height={250}>
                      <AreaChart data={mockRevenueForecast}>
                        <defs>
                          <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'rgba(10, 10, 10, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff', fontSize: '12px' }}
                        />
                        <XAxis dataKey="name" stroke="#52525B" fontSize={12} tickLine={false} axisLine={false} />
                        <Area type="monotone" dataKey="actual" name="Actual Closed ($K)" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorActual)" />
                        <Area type="monotone" dataKey="forecast" name="AI Forecast ($K)" stroke="#6366F1" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorForecast)" />
                      </AreaChart>
                    </ResponsiveContainer>
                 </div>
               </div>

               {/* AI Copilot Panel */}
               <div className="glass p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 relative overflow-hidden flex flex-col">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[40px] rounded-full"></div>
                 <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-6 flex items-center gap-2 relative z-10">
                   <BrainCircuit className="w-4 h-4"/> Next Best Actions
                 </h3>
                 <div className="space-y-4 relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                   
                   <div className="p-4 bg-black/40 border border-white/5 hover:border-emerald-500/30 rounded-xl flex flex-col gap-3 transition-colors cursor-pointer group">
                     <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-md bg-indigo-500/20 text-indigo-400 mt-0.5">
                          <MessageSquare className="w-4 h-4" />
                        </div>
                        <div>
                           <div className="flex justify-between items-start mb-1">
                             <h4 className="text-xs font-bold text-white">Send Pricing Proposal</h4>
                             <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20">92% Win Prob</span>
                           </div>
                          <p className="text-[10px] text-gray-400">Acme Corp visited pricing page 3 times today. Intent signal extremely high.</p>
                        </div>
                     </div>
                     <button className="w-full text-[10px] font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-2 rounded uppercase tracking-wider transition-colors border border-emerald-500/20">
                        Auto-Draft Email
                     </button>
                   </div>
                   
                   <div className="p-4 bg-black/40 border border-white/5 hover:border-white/20 rounded-xl flex flex-col gap-3 transition-colors cursor-pointer opacity-70">
                     <div className="flex items-start gap-3">
                        <div className="p-1.5 rounded-md bg-amber-500/20 text-amber-400 mt-0.5">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white mb-1">Schedule Intervention Call</h4>
                          <p className="text-[10px] text-gray-400">Stark Industries deal stalled in Legal. AI detects waning sentiment.</p>
                        </div>
                     </div>
                   </div>

                 </div>
               </div>
             </div>
          </div>
        )}

        {/* 🗺️ DEAL PIPELINE */}
        {activeTab === 'pipeline' && (
          <div className="flex-1 flex gap-6 overflow-x-auto p-6 lg:p-8 custom-scrollbar h-full items-start">
             {['discovery', 'proposal', 'negotiation', 'closed-won'].map(stage => {
                const stageDeals = mockPipeline.filter(d => d.stage === stage);
                
                return (
                   <div key={stage} className="min-w-[320px] w-[320px] flex flex-col h-full bg-[#080808] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                      <div className="flex flex-col mb-0 p-4 border-b border-white/5 bg-[#0A0A0A]">
                         <div className="flex justify-between items-center mb-1">
                           <h3 className="font-bold text-sm text-gray-300 uppercase tracking-wider flex items-center gap-2">
                             {stage.replace('-', ' ')}
                             <span className="bg-white/10 text-white text-[10px] px-2 py-0.5 rounded-full">{stageDeals.length}</span>
                           </h3>
                           <button className="text-gray-500 hover:text-white transition-colors"><Plus className="w-4 h-4" /></button>
                         </div>
                         <p className="text-xs text-gray-500 font-mono">
                            {stageDeals.reduce((acc, curr) => acc + parseInt(curr.value.replace(/\D/g, '')), 0).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}
                         </p>
                      </div>

                      <div className="flex-1 space-y-3 custom-scrollbar p-3 overflow-y-auto">
                         {stageDeals.map(deal => (
                            <motion.div
                               layoutId={deal.id}
                               key={deal.id}
                               className="glass rounded-xl p-4 cursor-grab active:cursor-grabbing border border-white/5 group hover:border-white/20 transition-colors bg-[#0D0D0D]"
                            >
                               <div className="flex justify-between items-start mb-3">
                                 <h4 className="text-sm font-bold text-white leading-snug">{deal.name}</h4>
                                 <div className="flex gap-1.5">
                                    {deal.risk && <ShieldAlert className="w-4 h-4 text-rose-500"/>}
                                    <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold rounded">
                                       {deal.aiScore} AI
                                    </span>
                                 </div>
                               </div>

                               <p className="text-xs font-mono text-gray-400 mb-4">{deal.value}</p>

                               <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-gray-500">
                                  <span>Prob: <span className="font-bold text-gray-300">{deal.prob}%</span></span>
                                  <span className="flex items-center gap-1"><Cpu className="w-3 h-3 text-indigo-400"/> Score Active</span>
                               </div>
                            </motion.div>
                         ))}
                      </div>
                   </div>
                );
             })}
          </div>
        )}

        {/* 🧬 DIGITAL TWIN SIMULATION */}
        {activeTab === 'simulation' && (
          <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
             <div className="text-center mb-8">
               <div className="w-16 h-16 bg-gradient-to-tr from-emerald-600 to-indigo-600 rounded-2xl flex flex-col items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(16,185,129,0.3)] border border-emerald-500/30">
                  <BrainCircuit className="w-8 h-8 text-white" />
               </div>
               <h2 className="text-2xl font-bold text-white mb-2">Deal Simulation Engine</h2>
               <p className="text-gray-400 text-sm">Run 'What-If' scenarios across your pipeline to optimize outcome probability before acting.</p>
             </div>

             <div className="glass p-6 rounded-2xl border border-white/5 bg-[#0A0A0A] relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none"></div>
                
                <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-6 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400"/> Scenario Configurator
                </h3>

                <div className="bg-[#050505] p-5 rounded-xl border border-white/5 flex flex-col md:flex-row items-center gap-4 mb-6">
                   <span className="text-xs font-mono text-gray-500">IF WE ADD</span>
                   <select className="bg-white/5 border border-white/10 text-white text-xs px-3 py-2 rounded-lg outline-none focus:border-emerald-500/50">
                      <option>10% Discount</option>
                      <option>Executive Sponsor</option>
                      <option>Priority Support Tier</option>
                   </select>
                   <span className="text-xs font-mono text-gray-500">TO DEAL</span>
                   <select className="bg-white/5 border border-white/10 text-white text-xs px-3 py-2 rounded-lg outline-none focus:border-emerald-500/50">
                      <option>Acme Corp Enterprise</option>
                      <option>Stark Industries</option>
                   </select>
                   <button className="ml-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-all shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                      Run Monte Carlo Sim
                   </button>
                </div>

                {/* Simulation Output */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/5 relative z-10">
                   <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Win Probability</p>
                      <div className="flex items-end gap-2">
                         <span className="text-3xl font-black text-white">85% <span className="text-emerald-400">→ 98%</span></span>
                      </div>
                   </div>
                   <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Sales Velocity Impact</p>
                      <div className="flex items-end gap-2">
                         <span className="text-3xl font-black text-white">-14 <span className="text-sm font-medium text-gray-400">Days to close</span></span>
                      </div>
                   </div>
                   <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Revenue Impact</p>
                      <div className="flex items-end gap-2">
                         <span className="text-3xl font-black text-rose-400">-$12k <span className="text-sm font-medium text-gray-400">Margin Hit</span></span>
                      </div>
                   </div>
                </div>

             </div>
          </div>
        )}

        {/* 🤖 OTHERS (Placeholders) */}
        {!['command', 'pipeline', 'simulation'].includes(activeTab) && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center max-w-md mx-auto px-4">
             <div className="w-16 h-16 ai-gradient rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <BrainCircuit className="w-8 h-8 text-white" />
             </div>
             <h2 className="text-xl font-bold text-white mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Engine</h2>
             <p className="text-sm text-gray-400 mb-6 leading-relaxed">
               This deeply specialized component connects real-time data to backend predictive logic. Full interactive views will initialize upon data ingestion layer parity.
             </p>
             <button onClick={() => setActiveTab('command')} className="text-xs font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2 rounded-lg uppercase tracking-wider transition-colors border border-emerald-500/20">
               Return to Platform Command
             </button>
          </div>
        )}

      </div>
    </div>
  );
}
