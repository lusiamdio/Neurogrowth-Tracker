import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, Search, Mic, Activity, Target, AlertTriangle, Sparkles, 
  ChevronDown, Plus, Filter, LayoutDashboard, CheckSquare, 
  CalendarDays, Users, Radar, GitMerge
} from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib/utils';
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from 'recharts';

const mockChartData = [
  { name: 'Mon', value: 40 },
  { name: 'Tue', value: 30 },
  { name: 'Wed', value: 65 },
  { name: 'Thu', value: 45 },
  { name: 'Fri', value: 80 },
  { name: 'Sat', value: 55 },
  { name: 'Sun', value: 90 },
];

export function Dashboard() {
  const { projects } = useStore();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex-1 flex flex-col h-[100vh] w-full bg-[#050505] overflow-hidden">
      
      {/* 🟢 TOP NAVIGATION BAR */}
      <header className="h-16 px-6 lg:px-8 flex items-center justify-between border-b border-white/5 shrink-0 bg-[#0A0A0A]/80 backdrop-blur-md z-20">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg ai-gradient flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <button className="flex items-center gap-2 text-sm font-semibold text-white hover:bg-white/5 py-1.5 px-3 rounded-lg transition-colors border border-transparent hover:border-white/10">
            NeuroGrowth Inc <ChevronDown className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 max-w-md hidden md:block mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search tasks, people, insights..." 
              className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500/50 transition-colors shadow-inner"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 relative text-gray-400 hover:text-white transition-colors hover:bg-white/5 rounded-full">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-[#0A0A0A]"></span>
          </button>
          <button className="p-2 text-gray-400 hover:text-white transition-colors hover:bg-white/5 rounded-full">
            <Mic className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full ml-2 border-2 border-indigo-500/30 overflow-hidden cursor-pointer hover:border-indigo-500 transition-colors">
            <img src="https://i.pravatar.cc/150?u=admin" alt="User" />
          </div>
        </div>
      </header>

      {/* 🟩 MAIN HEADER & ACTION BAR */}
      <div className="px-6 lg:px-8 py-5 border-b border-white/5 bg-[#080808] shrink-0 z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">System On Track</span>
          </div>
          <p className="text-sm text-gray-400 hidden sm:block">AI Confidence: <span className="text-white font-medium">92%</span></p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-lg text-xs font-semibold transition-colors border border-white/10 flex-1 md:flex-none justify-center">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] flex-1 md:flex-none justify-center">
            <Plus className="w-4 h-4" /> New Task
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* 🧩 PRIMARY NAVIGATION (Inner Left Panel for MVP Dashboard) */}
        <div className="w-48 bg-[#050505] border-r border-white/5 hidden lg:flex flex-col p-4 space-y-1">
          {[
            { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
            { id: 'tasks', icon: CheckSquare, label: 'Tasks' },
            { id: 'timeline', icon: CalendarDays, label: 'Timeline' },
            { id: 'resources', icon: Users, label: 'Resources' },
            { id: 'risks', icon: AlertTriangle, label: 'Risks', alert: true },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group relative",
                activeTab === item.id 
                  ? "bg-white/10 text-white" 
                  : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
              )}
            >
              <item.icon className={cn("w-4 h-4", activeTab === item.id ? "text-indigo-400" : "text-gray-500")} />
              {item.label}
              {item.alert && <span className="absolute right-3 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>}
            </button>
          ))}
        </div>

        {/* 🧠 CORE DASHBOARD SECTIONS */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#050505] p-6 lg:p-8">
          
          {activeTab === 'overview' && (
            <div className="max-w-7xl mx-auto space-y-8">
              
              {/* Widgets Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* A. Execution Health */}
                <div className="glass p-6 rounded-2xl border border-white/5 flex flex-col hover:border-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-sm font-bold tracking-wider text-gray-500 uppercase flex items-center gap-2">
                       <Activity className="w-4 h-4 text-emerald-400" /> Execution Health
                    </h3>
                  </div>
                  <div className="flex items-end gap-3 mb-4">
                    <span className="text-4xl font-black text-white">84%</span>
                    <span className="text-sm text-emerald-400 mb-1">+2% vs last week</span>
                  </div>
                  <div className="space-y-3 mt-auto border-t border-white/5 pt-4">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400">AI Confidence Score</span>
                      <span className="text-white font-bold">92%</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400">Bottlenecks Detected</span>
                      <span className="text-rose-400 font-bold">2 active</span>
                    </div>
                  </div>
                </div>

                {/* B. Goals & OKRs */}
                <div className="glass p-6 rounded-2xl border border-white/5 flex flex-col hover:border-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-sm font-bold tracking-wider text-gray-500 uppercase flex items-center gap-2">
                       <Target className="w-4 h-4 text-purple-400" /> Active Goals
                    </h3>
                  </div>
                  <div className="flex-1 flex flex-col gap-4 justify-center">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-200">Q3 Enterprise Launch</span>
                        <span className="text-purple-400 font-bold">75%</span>
                      </div>
                      <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                         <div className="h-full bg-purple-500 w-[75%] rounded-full"></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-200">Reduce Churn to &lt;2%</span>
                        <span className="text-purple-400 font-bold">40%</span>
                      </div>
                      <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                         <div className="h-full bg-purple-500 w-[40%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* C. Strategic Radar */}
                <div className="glass p-6 rounded-2xl border border-white/5 flex flex-col hover:border-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-sm font-bold tracking-wider text-gray-500 uppercase flex items-center gap-2">
                       <Radar className="w-4 h-4 text-amber-400" /> Strategic Radar
                    </h3>
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                     <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shadow-[0_0_8px_rgba(245,158,11,0.8)]"></div>
                        <div>
                          <h4 className="text-xs font-bold text-white mb-0.5">Competitor Feature Risk</h4>
                          <p className="text-[10px] text-gray-400">Acme released a competing GenAI module.</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-3 opacity-70">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5"></div>
                        <div>
                          <h4 className="text-xs font-bold text-white mb-0.5">Growth Opportunity</h4>
                          <p className="text-[10px] text-gray-400">EMEA region showing +45% organic interest.</p>
                        </div>
                     </div>
                  </div>
                </div>
              </div>

              {/* D. AI Insights Feed & Active Projects */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="lg:col-span-2 glass rounded-2xl border border-white/5 p-6 min-h-[300px] flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-sm font-bold tracking-wider text-gray-500 uppercase">Velocity Trajectory</h3>
                  </div>
                  <div className="flex-1 w-full min-h-[200px]">
                    <ResponsiveContainer width="100%" height={250} minWidth={0}>
                      <AreaChart data={mockChartData}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'rgba(5, 5, 5, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                          itemStyle={{ color: '#E5E7EB' }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#6366F1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="glass rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6 flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[40px] rounded-full"></div>
                  <h3 className="text-sm font-bold tracking-wider text-indigo-400 uppercase mb-4 flex items-center gap-2">
                     <Sparkles className="w-4 h-4" /> AI Insights Feed
                  </h3>
                  
                  <div className="space-y-4 relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                     <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                       <p className="text-xs text-rose-300 font-semibold mb-1">Risk Warning</p>
                       <p className="text-[11px] text-gray-300">You are likely to miss the Beta Launch deadline by 3 days based on current merge velocities.</p>
                     </div>
                     <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                       <p className="text-xs text-emerald-300 font-semibold mb-1">Optimization</p>
                       <p className="text-[11px] text-gray-300">Reallocating 2 backend engineers to Project Y will clear the API bottleneck.</p>
                     </div>
                     <div className="p-3 bg-black/40 border border-white/5 rounded-xl opacity-60">
                       <p className="text-xs text-amber-300 font-semibold mb-1">Blocker Detected</p>
                       <p className="text-[11px] text-gray-300">Auth Module task is stalled awaiting design approval.</p>
                     </div>
                  </div>
                  
                  <button className="mt-4 w-full py-2 bg-indigo-600/20 hover:bg-indigo-600/40 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors">
                    Execute AI Fixes
                  </button>
                </div>
              </div>

            </div>
          )}

          {activeTab !== 'overview' && (
            <div className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                <GitMerge className="w-8 h-8 text-gray-500" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Engine</h2>
              <p className="text-sm text-gray-400">
                This deep view is part of the Neuro OS MVP but is currently isolated. Use the AI Action Bar or the Overview widgets to interact with these nodes.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
