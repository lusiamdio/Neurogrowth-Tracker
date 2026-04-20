import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, Users, Sparkles, Link2, Bell, ShieldCheck, Palette, Search, CheckCircle2, ChevronRight, 
  Cpu, Activity, Zap, Server, Lock, ToggleLeft, ToggleRight, LayoutDashboard, BrainCircuit, Plus,
  ListFilter
} from 'lucide-react';
import { cn } from '../lib/utils';

export function Settings() {
  const [activeTab, setActiveTab] = useState<'users'|'ai'|'integrations'|'notifications'|'security'|'appearance'>('ai');
  
  // Interactive Toggles State
  const [insightEnabled, setInsightEnabled] = useState(true);
  const [bundleInsights, setBundleInsights] = useState(true);
  const [suggestActions, setSuggestActions] = useState(true);
  const [meaningfulAlerts, setMeaningfulAlerts] = useState(true);

  const tabs = [
    { id: 'users', label: 'Users & Roles', icon: Users },
    { id: 'ai', label: 'AI Settings (Neuro)', icon: Sparkles },
    { id: 'integrations', label: 'Integrations Hub', icon: Link2 },
    { id: 'notifications', label: 'Alert Intelligence', icon: Bell },
    { id: 'security', label: 'Security & Access', icon: ShieldCheck },
    { id: 'appearance', label: 'Experience (UX)', icon: Palette },
  ];

  return (
    <div className="flex-1 overflow-y-auto w-full h-[100vh] flex bg-[#050505]">
      {/* 🧭 Settings Sidebar */}
      <div className="w-64 border-r border-white/5 bg-[#080808]/80 p-6 flex flex-col h-full hidden md:flex shrink-0 z-10 backdrop-blur-md">
        <h2 className="text-xl font-bold text-white mb-6 tracking-tight">System Control</h2>
        
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search core settings..." 
            className="w-full bg-[#030303] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-indigo-500/50 transition-colors text-white shadow-inner"
          />
        </div>

        <nav className="flex-1 space-y-1 pr-2 custom-scrollbar overflow-y-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all text-xs font-bold uppercase tracking-wider",
                activeTab === tab.id 
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                  : "text-gray-500 hover:text-gray-300 hover:bg-white/5 border border-transparent"
              )}
            >
              <div className="flex items-center gap-3">
                 <tab.icon className="w-4 h-4" />
                 {tab.label}
              </div>
              {activeTab === tab.id && <ChevronRight className="w-3 h-3 text-indigo-400/50" />}
            </button>
          ))}
        </nav>

        {/* Global System Status */}
        <div className="mt-auto pt-6 border-t border-white/5">
           <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/20">
             <div className="flex items-center gap-2 mb-2">
               <Activity className="w-4 h-4 text-emerald-400" />
               <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">System Healthy</span>
             </div>
             <p className="text-[10px] text-gray-400 leading-relaxed">All AI cores, integrations, and security protocols operating optimally.</p>
           </div>
        </div>
      </div>

      {/* ⚙️ Content Area */}
      <div className="flex-1 p-6 lg:p-10 max-w-5xl overflow-y-auto relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>

        {/* 🤖 AI SETTINGS (NEURO INTELLIGENCE CORE) */}
        {activeTab === 'ai' && (
           <div className="space-y-8 relative z-10 w-full">
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                   <BrainCircuit className="w-6 h-6 text-indigo-400" /> Neuro AI Core Configuration
                </h1>
                <p className="text-sm text-gray-400">Manage autonomy levels, system personality, and global intelligence parameters.</p>
              </div>

              {/* AI Personality & Global Logic */}
              <section className="glass rounded-2xl p-6 border border-white/5 bg-[#0A0A0A]">
                <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4 text-indigo-400"/> AI Personality & Engine Core
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-white/5">
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2 block">Communication Tone</label>
                    <select className="w-full bg-[#050505] border border-white/10 text-white text-xs px-3 py-2.5 rounded-lg outline-none focus:border-indigo-500/50">
                      <option>Balanced (Default)</option>
                      <option>Formal / Professional</option>
                      <option>Aggressive Growth</option>
                      <option>Strategic / Analytical</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2 block">Decision Style</label>
                    <select className="w-full bg-[#050505] border border-white/10 text-white text-xs px-3 py-2.5 rounded-lg outline-none focus:border-indigo-500/50">
                      <option>Balanced Action</option>
                      <option>Conservative (Low Risk)</option>
                      <option>High-Risk Growth (Aggressive)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 flex justify-between items-center group">
                  <div>
                    <h4 className="text-sm font-bold text-white">Neuro Insight Engine (Global AI Controller)</h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">Enables system-wide contextual intelligence to optimize OS settings, workflows, and integrations dynamically.</p>
                  </div>
                  <button onClick={() => setInsightEnabled(!insightEnabled)} className="shrink-0 ml-4 outline-none">
                    {insightEnabled ? (
                      <ToggleRight className="w-10 h-10 text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)] transition-all" />
                    ) : (
                      <ToggleLeft className="w-10 h-10 text-gray-600 hover:text-gray-400 transition-all" />
                    )}
                  </button>
                </div>
              </section>

              {/* Autonomy Level */}
              <section className="glass rounded-2xl p-6 border border-white/5 bg-[#0A0A0A]">
                <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-400"/> AI Autonomy Scale
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { id: '1', level: 'Level 1', title: 'Passive Assistance', desc: 'Suggest only. Requires execution.', active: false, color: 'text-gray-400' },
                    { id: '2', level: 'Level 2', title: 'Smart Recommendations', desc: 'Pre-builds actions for approval.', active: true, color: 'text-indigo-400' },
                    { id: '3', level: 'Level 3', title: 'Auto-Execute (Safe)', desc: 'Autonomous execution with guardrails.', active: false, color: 'text-amber-400' },
                    { id: '4', level: 'Level 4', title: 'Fully Autonomous', desc: 'Complete system control. Executive only.', active: false, color: 'text-rose-400' },
                  ].map(level => (
                    <div key={level.id} className={cn(
                      "p-4 rounded-xl border flex flex-col gap-2 cursor-pointer transition-all",
                      level.active ? "bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.15)]" : "bg-white/5 border-white/5 hover:border-white/10"
                    )}>
                      <span className={cn("text-[9px] uppercase font-bold tracking-widest", level.color)}>{level.level}</span>
                      <h4 className="text-sm font-bold text-white">{level.title}</h4>
                      <p className="text-[10px] text-gray-500 leading-relaxed flex-1">{level.desc}</p>
                      {level.active && (
                         <div className="mt-2 flex items-center justify-between text-indigo-400 border-t border-indigo-500/20 pt-2">
                            <span className="text-[10px] font-bold">ACTIVE</span>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                         </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
           </div>
        )}

        {/* 📣 NOTIFICATIONS / ALERT INTELLIGENCE */}
        {activeTab === 'notifications' && (
           <div className="space-y-8 relative z-10 w-full">
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                   <Bell className="w-6 h-6 text-amber-400" /> Alert Intelligence System
                </h1>
                <p className="text-sm text-gray-400">Control event frequencies, noise-reduction algorithms, and smart-action bundling.</p>
              </div>

              <section className="glass rounded-2xl p-6 border border-white/5 bg-[#0A0A0A]">
                <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400"/> AI Notification Engine Controls
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-[#050505] rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                     <div>
                       <h4 className="text-sm font-bold text-white mb-0.5">Action-Oriented Alerts</h4>
                       <p className="text-[10px] text-gray-500 max-w-lg">Neuro Engine suggests executing immediate actionable solutions directly within the notification prompt instead of just blasting alerts.</p>
                     </div>
                     <button onClick={() => setSuggestActions(!suggestActions)} className="outline-none">
                       {suggestActions ? <ToggleRight className="w-8 h-8 text-emerald-400" /> : <ToggleLeft className="w-8 h-8 text-gray-600" />}
                     </button>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-[#050505] rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                     <div>
                       <h4 className="text-sm font-bold text-white mb-0.5">Bundle Related AI Insights</h4>
                       <p className="text-[10px] text-gray-500 max-w-lg">Intelligently bundles related insights from CRM, Resource OS, and Product OS into a singular digestible brief to cut noise.</p>
                     </div>
                     <button onClick={() => setBundleInsights(!bundleInsights)} className="outline-none">
                       {bundleInsights ? <ToggleRight className="w-8 h-8 text-emerald-400" /> : <ToggleLeft className="w-8 h-8 text-gray-600" />}
                     </button>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-[#050505] rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                     <div>
                       <h4 className="text-sm font-bold text-white mb-0.5">Meaningful Alert Filtering</h4>
                       <p className="text-[10px] text-gray-500 max-w-lg">AI auto-filters out standard CRUD pings and only pushes impact-level events (high revenue risk, capacity crashes).</p>
                     </div>
                     <button onClick={() => setMeaningfulAlerts(!meaningfulAlerts)} className="outline-none">
                       {meaningfulAlerts ? <ToggleRight className="w-8 h-8 text-emerald-400" /> : <ToggleLeft className="w-8 h-8 text-gray-600" />}
                     </button>
                  </div>
                </div>
              </section>
           </div>
        )}

        {/* 👥 USERS & ROLES */}
        {activeTab === 'users' && (
           <div className="space-y-8 relative z-10 w-full">
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                   <Users className="w-6 h-6 text-fuchsia-400" /> Organization Intelligence Layer
                </h1>
                <p className="text-sm text-gray-400">Manage Digital Twins, Role-Based Access Control (RBAC), and Conditional Logic.</p>
              </div>

               <div className="glass rounded-2xl p-6 border border-white/5 bg-[#0A0A0A]">
                  <div className="flex justify-between items-center mb-6">
                     <h3 className="text-sm font-bold text-white uppercase tracking-wider">Active Directory</h3>
                     <button className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-[0_0_15px_rgba(217,70,239,0.3)] flex items-center gap-2">
                        <Plus className="w-3 h-3"/> Invite Member
                     </button>
                  </div>

                  <div className="space-y-2">
                     <div className="flex items-center justify-between p-3 bg-[#050505] rounded-xl border border-white/5">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-fuchsia-500 to-indigo-500 flex items-center justify-center text-xs font-bold text-white">AS</div>
                           <div>
                              <p className="text-xs font-bold text-white">Alex Santos</p>
                              <p className="text-[10px] text-gray-500">VP of Product</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <span className="text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 uppercase">Admin</span>
                           <span className="text-[10px] text-gray-600">Active now</span>
                        </div>
                     </div>
                  </div>
               </div>
           </div>
        )}

        {/* 🔒 SECURITY & ACCESS */}
        {activeTab === 'security' && (
           <div className="space-y-8 relative z-10 w-full">
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                   <ShieldCheck className="w-6 h-6 text-rose-400" /> Enterprise Security Control
                </h1>
                <p className="text-sm text-gray-400">Manage deep encryption rules, anomaly tracking, and access protocols.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Comprehensive Module-Level Audit Trail */}
                 <section className="col-span-1 md:col-span-2 glass rounded-2xl p-6 border border-white/5 bg-[#0A0A0A]">
                   <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                     <ListFilter className="w-4 h-4 text-cyan-400"/> Comprehensive Module-Level Audit Trail
                   </h3>
                   <div className="bg-[#050505] rounded-xl border border-white/5 overflow-x-auto">
                      <div className="flex border-b border-white/5 bg-white/5 px-4 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider min-w-[700px]">
                         <div className="w-[20%]">Timestamp</div>
                         <div className="w-[25%]">User / Autonomous Agent</div>
                         <div className="w-[20%]">Target Module</div>
                         <div className="w-[35%]">Action & Change History</div>
                      </div>
                      <div className="px-4 py-3 flex text-xs border-b border-white/5 text-gray-300 min-w-[700px]">
                         <div className="w-[20%] text-[10px] font-mono text-gray-500">Today 18:32:01</div>
                         <div className="w-[25%] flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-fuchsia-500/20 text-fuchsia-400 flex items-center justify-center text-[8px] font-bold">AS</span> Alex Santos</div>
                         <div className="w-[20%] text-emerald-400"><span className="bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px]">Sales OS</span></div>
                         <div className="w-[35%] text-gray-400">Advanced 'Stark Ind' to <span className="text-white font-medium">Negotiation</span> stage</div>
                      </div>
                      <div className="px-4 py-3 flex text-xs border-b border-white/5 text-gray-300 min-w-[700px]">
                         <div className="w-[20%] text-[10px] font-mono text-gray-500">Today 17:15:44</div>
                         <div className="w-[25%] flex items-center gap-2"><Sparkles className="w-4 h-4 text-indigo-400"/> Neuro Engine Level 3</div>
                         <div className="w-[20%] text-rose-400"><span className="bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded text-[10px]">Growth OS</span></div>
                         <div className="w-[35%] text-gray-400">Shifted +20% budget → <span className="text-white font-medium">Ad Funnel C</span></div>
                      </div>
                      <div className="px-4 py-3 flex text-xs text-gray-300 min-w-[700px]">
                         <div className="w-[20%] text-[10px] font-mono text-gray-500">Today 14:02:12</div>
                         <div className="w-[25%] flex items-center gap-2"><span className="w-4 h-4 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-[8px] font-bold">JT</span> Jordan Tech</div>
                         <div className="w-[20%] text-indigo-400"><span className="bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded text-[10px]">System Config</span></div>
                         <div className="w-[35%] text-gray-400">Re-generated active Zapier webhook token</div>
                      </div>
                   </div>
                 </section>

                 <section className="glass rounded-2xl p-6 border border-white/5 bg-[#0A0A0A]">
                   <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                     <Lock className="w-4 h-4 text-emerald-400"/> Authentication & Access
                   </h3>
                   <div className="space-y-4">
                     <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-bold text-white">Require 2FA</p>
                          <p className="text-[10px] text-gray-500">Mandatory Multi-Factor Auth for all Admin-level roles.</p>
                        </div>
                        <ToggleRight className="w-8 h-8 text-emerald-400" />
                     </div>
                     <div className="flex justify-between items-center pt-2 border-t border-white/5">
                        <div>
                          <p className="text-sm font-bold text-white">Geofencing Restriction</p>
                          <p className="text-[10px] text-gray-500">Block logins outside approved country IP blocks.</p>
                        </div>
                        <ToggleLeft className="w-8 h-8 text-gray-600" />
                     </div>
                   </div>
                 </section>

                 <section className="glass rounded-2xl p-6 border border-rose-500/20 bg-rose-500/5">
                    <div className="flex justify-between items-start mb-4">
                       <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider flex items-center gap-2">
                         <Zap className="w-4 h-4 text-rose-400"/> AI Threat Intelligence
                       </h3>
                    </div>
                    <div className="bg-[#050505] border border-rose-500/30 p-4 rounded-xl">
                       <div className="flex items-center gap-3 mb-3">
                         <div className="bg-rose-500/20 p-2 rounded-lg shrink-0"><Activity className="w-4 h-4 text-rose-400"/></div>
                         <p className="text-xs font-bold text-white">Anomaly Detected: High Data Export</p>
                       </div>
                       <p className="text-[10px] text-gray-400 mb-3">User 'Operator-X' downloaded 400x baseline CRM data threshold. Account temporarily suspended.</p>
                       <button className="bg-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white px-3 py-2 rounded text-[10px] uppercase tracking-wider font-bold transition-colors border border-rose-500/30 w-full shadow-[0_0_15px_rgba(225,29,72,0.1)]">Review Incident Data</button>
                    </div>
                 </section>
              </div>
           </div>
        )}

        {/* 🤖 OTHERS (Placeholders) */}
        {!['ai', 'users', 'security', 'notifications'].includes(activeTab) && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center max-w-md mx-auto px-4">
             <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6">
                <LayoutDashboard className="w-8 h-8 text-gray-500" />
             </div>
             <h2 className="text-xl font-bold text-white mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Control System</h2>
             <p className="text-sm text-gray-400 mb-6 leading-relaxed">
               This configuration interface manages deep systemic hooks. Visual modules will deploy upon active integration of selected 3rd party providers or stylistic logic mapping.
             </p>
          </div>
        )}

      </div>
    </div>
  );
}
