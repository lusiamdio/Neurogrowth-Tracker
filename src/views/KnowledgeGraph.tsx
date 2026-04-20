import { motion } from 'motion/react';
import { Network, Search, Filter, Box, Layers, Users, Zap, Database } from 'lucide-react';
import { useState } from 'react';

export function KnowledgeGraph() {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const filters = ['All', 'People', 'Projects', 'Features', 'Decisions'];

  return (
    <div className="flex-1 p-0 overflow-hidden w-full h-[100vh] flex flex-col relative bg-[#020202]">
      {/* Overlay UI */}
      <div className="absolute inset-0 pointer-events-none z-10 p-6 lg:p-8 flex flex-col justify-between">
        
        {/* Header */}
        <header className="flex justify-between items-start pointer-events-auto">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400">
                <Network className="w-5 h-5" />
              </div>
              Knowledge Graph
            </h1>
            <p className="text-sm text-gray-400 mt-1 drop-shadow-md">Living map of organizational intelligence</p>
          </div>
          
          <div className="flex flex-col gap-3 items-end">
            <div className="relative pointer-events-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Query graph (e.g. 'Cause of delayed projects')" 
                className="w-80 bg-black/50 backdrop-blur-md border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors text-white shadow-xl"
              />
            </div>
            
            <div className="flex items-center gap-1 bg-black/50 backdrop-blur-md p-1 rounded-lg border border-white/10 shadow-xl pointer-events-auto">
              {filters.map(f => (
                <button 
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${activeFilter === f ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Floating Insight Panel */}
        <div className="w-[350px] bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl pointer-events-auto align-bottom">
           <div className="flex items-center gap-2 mb-3">
             <Zap className="w-4 h-4 text-emerald-400" />
             <span className="text-xs font-bold text-white uppercase tracking-wider">AI Graph Insight</span>
           </div>
           <p className="text-sm text-gray-300 leading-relaxed">
             Analysis of nodes reveals <strong className="text-white">Alex Admin</strong> is a critical bottleneck across <span className="text-emerald-400">3 features</span> tied to Q3 Revenue.
           </p>
           <button className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold rounded-lg transition-colors border border-white/5">
             Explore Relationship
           </button>
        </div>
      </div>

      {/* Simulated D3 / Graph Canvas Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-70">
         {/* This acts as a stylistic placeholder for the actual interactive Node Graph canvas */}
         <div className="relative w-full h-full">
            {/* Center Node */}
            <motion.div 
               animate={{ scale: [1, 1.05, 1] }} 
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className="w-16 h-16 rounded-full bg-indigo-500/20 border-2 border-indigo-400 flex items-center justify-center shadow-[0_0_50px_rgba(99,102,241,0.3)] backdrop-blur-md">
                 <Database className="w-6 h-6 text-indigo-300" />
              </div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-bold text-indigo-200 whitespace-nowrap bg-black/50 px-2 py-0.5 rounded">Core OS</span>
            </motion.div>

            {/* Simulated connections & nodes */}
            <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
              <motion.line x1="50%" y1="50%" x2="30%" y2="30%" stroke="rgba(99,102,241,0.3)" strokeWidth="2" strokeDasharray="4 4" 
                 animate={{ strokeDashoffset: [0, -100] }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              />
              <motion.line x1="50%" y1="50%" x2="70%" y2="25%" stroke="rgba(16,185,129,0.3)" strokeWidth="2" 
                 animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 3, repeat: Infinity }}
              />
              <line x1="50%" y1="50%" x2="60%" y2="70%" stroke="rgba(244,63,94,0.3)" strokeWidth="2" />
               <line x1="50%" y1="50%" x2="20%" y2="60%" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            </svg>

            {/* Orbiting nodes */}
            <div className="absolute top-[30%] left-[30%] -translate-x-1/2 -translate-y-1/2">
               <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-400 flex items-center justify-center backdrop-blur-md cursor-pointer hover:bg-purple-500/40 transition-colors pointer-events-auto">
                 <Users className="w-4 h-4 text-purple-300" />
               </div>
               <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 whitespace-nowrap">Design Team</span>
            </div>

            <div className="absolute top-[25%] left-[70%] -translate-x-1/2 -translate-y-1/2">
               <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center backdrop-blur-md cursor-pointer hover:bg-emerald-500/40 transition-colors pointer-events-auto relative">
                 <Box className="w-5 h-5 text-emerald-300" />
                 <div className="absolute -right-1 -top-1 w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
               </div>
               <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 whitespace-nowrap">Auth v2.0 (Active)</span>
            </div>

            <div className="absolute top-[70%] left-[60%] -translate-x-1/2 -translate-y-1/2">
               <div className="w-8 h-8 rounded-full bg-rose-500/20 border border-rose-400 flex items-center justify-center backdrop-blur-md cursor-pointer hover:bg-rose-500/40 transition-colors pointer-events-auto">
                 <Layers className="w-3 h-3 text-rose-300" />
               </div>
               <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-rose-400 whitespace-nowrap">Delay Event</span>
            </div>
            
            <div className="absolute top-[60%] left-[20%] -translate-x-1/2 -translate-y-1/2">
               <div className="w-10 h-10 rounded-full bg-white/5 border border-white/20 flex items-center justify-center backdrop-blur-md cursor-pointer hover:bg-white/10 transition-colors pointer-events-auto">
                 <Zap className="w-4 h-4 text-gray-300" />
               </div>
               <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-400 whitespace-nowrap">Decision: Pivot</span>
            </div>

         </div>
      </div>
    </div>
  );
}
