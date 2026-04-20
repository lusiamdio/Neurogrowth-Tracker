import { useState } from 'react';
import { motion } from 'motion/react';
import { GitBranch, Play, SlidersHorizontal, ArrowRight, Activity, Clock, Users, DollarSign, Zap, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { cn } from '../lib/utils';

const mockCurrentData = [
  { name: 'M1', progress: 20, cost: 30 },
  { name: 'M2', progress: 45, cost: 50 },
  { name: 'M3', progress: 60, cost: 70 },
  { name: 'M4', progress: 80, cost: 90 },
];

const mockSimulatedData = [
  { name: 'M1', progress: 20, cost: 30 },
  { name: 'M2', progress: 55, cost: 45 },
  { name: 'M3', progress: 80, cost: 60 },
  { name: 'M4', progress: 100, cost: 75 },
];

export function DigitalTwin() {
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [engineers, setEngineers] = useState(4);
  const [budget, setBudget] = useState(100);

  const handleRun = () => {
    setSimulationRunning(true);
    setTimeout(() => setSimulationRunning(false), 2000);
  };

  return (
    <div className="flex-1 p-6 lg:p-8 overflow-y-auto w-full h-[100vh] flex flex-col">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
            <GitBranch className="w-5 h-5" />
          </div>
          Digital Twin Engine
        </h1>
        <p className="text-sm text-gray-400 mt-1">Real-time organizational simulation & scenario testing</p>
      </header>

      {/* Controls & Scenarios */}
      <div className="glass p-4 rounded-xl border border-white/5 flex flex-wrap gap-6 items-center justify-between mb-6">
        <div className="flex items-center gap-6 flex-1">
          <div className="flex items-center gap-3 w-64">
             <Users className="w-4 h-4 text-gray-400" />
             <div className="flex-1">
               <div className="flex justify-between text-xs mb-1 text-gray-300">
                 <span>Engineers</span>
                 <span className="font-bold text-white">+{engineers} Added</span>
               </div>
               <input type="range" min="0" max="10" value={engineers} onChange={e => setEngineers(parseInt(e.target.value))} className="w-full accent-indigo-500" />
             </div>
          </div>
          <div className="flex items-center gap-3 w-64">
             <DollarSign className="w-4 h-4 text-gray-400" />
             <div className="flex-1">
               <div className="flex justify-between text-xs mb-1 text-gray-300">
                 <span>Budget Impact</span>
                 <span className="font-bold text-white">+${budget}k</span>
               </div>
               <input type="range" min="0" max="500" step="10" value={budget} onChange={e => setBudget(parseInt(e.target.value))} className="w-full accent-emerald-500" />
             </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <select className="bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
            <option>Scenario: Aggressive Delivery</option>
            <option>Scenario: Cost Reduction</option>
            <option>Scenario: Max Quality</option>
          </select>
          <button 
            onClick={handleRun}
            className="flex items-center gap-2 px-6 py-2 bg-[#6366F1] hover:bg-indigo-500 text-white rounded-lg font-medium transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)]"
          >
            {simulationRunning ? <Activity className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            Run Simulation
          </button>
        </div>
      </div>

      {/* Simulation Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        
        {/* Current Reality */}
        <div className="glass rounded-2xl border border-white/5 p-6 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 blur-[80px] rounded-full pointer-events-none" />
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2 opacity-80">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            Current Reality
          </h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
               <p className="text-xs text-gray-400 mb-1">Proj. Completion</p>
               <p className="text-2xl font-bold text-white">4.2 <span className="text-sm font-normal text-gray-500">Months</span></p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
               <p className="text-xs text-gray-400 mb-1">Risk Score</p>
               <p className="text-2xl font-bold text-rose-400">78% <span className="text-sm font-normal text-gray-500">High</span></p>
            </div>
          </div>

          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height={250} minWidth={0}>
              <AreaChart data={mockCurrentData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReality" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F43F5E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="progress" stroke="#F43F5E" fillOpacity={1} fill="url(#colorReality)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Prediction / Simulation */}
        <div className="glass rounded-2xl border border-indigo-500/20 p-6 flex flex-col relative overflow-hidden bg-gradient-to-b from-indigo-500/5 to-transparent">
          <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none" />
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
            Simulated Future
          </h3>

          <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
            <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
               <p className="text-xs text-indigo-300/70 mb-1">Proj. Completion</p>
               <div className="flex items-center gap-2">
                 <p className="text-2xl font-bold text-white">2.8 <span className="text-sm font-normal text-indigo-200/50">Months</span></p>
                 <span className="text-xs text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold">-1.4m</span>
               </div>
            </div>
            <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
               <p className="text-xs text-indigo-300/70 mb-1">Risk Score</p>
               <div className="flex items-center gap-2">
                 <p className="text-2xl font-bold text-emerald-400">22% <span className="text-sm font-normal text-emerald-500/50">Low</span></p>
                 <span className="text-xs text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold">-56%</span>
               </div>
            </div>
          </div>

          <div className="flex-1 w-full min-h-[250px] relative z-10">
             {simulationRunning ? (
                <div className="absolute inset-0 flex items-center justify-center bg-[#050505]/50 backdrop-blur-sm z-20 rounded-xl">
                  <div className="flex flex-col items-center">
                    <Activity className="w-8 h-8 text-indigo-500 animate-pulse mb-3" />
                    <p className="text-sm text-indigo-300 animate-pulse font-mono flex gap-2">
                      <span>RUNNING_MONTE_CARLO</span>
                      <span>[98%]</span>
                    </p>
                  </div>
                </div>
             ) : null}
            <ResponsiveContainer width="100%" height={250} minWidth={0}>
              <AreaChart data={mockSimulatedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSimulated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="progress" stroke="#6366F1" strokeWidth={3} fillOpacity={1} fill="url(#colorSimulated)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* AI Insights & Tradeoffs */}
      <div className="mt-6 p-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 flex items-start gap-4">
        <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg shrink-0 mt-1">
           <Zap className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-white mb-2">AI Trade-off Analysis</h4>
          <p className="text-sm text-gray-300 leading-relaxed max-w-4xl">
            Adding <strong className="text-white">4 engineers</strong> costs <strong className="text-white">$100k</strong> but accelerates delivery by <strong className="text-emerald-400 text-bold">1.4 months</strong>. 
            This increases probability of hitting the Q3 launch window from 22% to 89%. 
            <span className="block mt-2 text-indigo-300">💡 Recommendation: <span className="font-semibold text-indigo-200">Execute this scenario. The ROI on early launch offsets the immediate resource cost by 3.2x.</span></span>
          </p>
        </div>
      </div>
    </div>
  );
}
