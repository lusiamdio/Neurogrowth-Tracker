import { useStore } from '../store';
import { motion } from 'motion/react';
import { Search, Filter, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../lib/utils';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

export function Resources() {
  const { members } = useStore();

  return (
    <div className="flex-1 p-6 lg:p-8 overflow-y-auto w-full h-[100vh]">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 px-2">
        <div>
          <h1 className="text-2xl font-bold text-white">Resource Planning</h1>
          <p className="text-sm text-gray-400">Manage team capacity and financial allocations.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search team..." 
              className="w-full bg-white/5 border border-white/10 rounded-md pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-indigo-500/50 transition-colors text-white"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-md text-xs font-medium transition-colors">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </header>

      {/* AI AI Panel (Top Insights) */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-xl p-4 mb-8 flex flex-col md:flex-row items-center gap-4 bg-gradient-to-r from-blue-900/20 to-purple-900/20"
      >
        <div className="p-2.5 bg-blue-500/20 rounded-lg text-blue-400">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-blue-200">AI Capacity Alert</h3>
          <p className="text-sm text-blue-300/80">Backend engineering is currently operating at 110% capacity. This poses a 40% risk of delaying the Auth API Integration task.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
          Auto-Rebalance
        </button>
      </motion.div>

      {/* Resource Table / Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {members.map((member, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            key={member.id} 
            className="glass rounded-2xl p-5 group cursor-pointer relative overflow-hidden glass-hover"
          >
            {/* Heatmap background glow for overloaded */}
            {member.workload > 100 && (
               <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 blur-3xl rounded-full" />
            )}
            
            <div className="flex items-start justify-between mb-4 relative z-10">
              <div className="flex items-center gap-3">
                <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-full border-2 border-white/10" />
                <div>
                  <h3 className="font-semibold text-white">{member.name}</h3>
                  <p className="text-xs text-gray-400">{member.role}</p>
                </div>
              </div>
              <span className={cn(
                "px-2 py-1 rounded text-xs font-bold",
                member.workload > 100 ? "bg-rose-500/20 text-rose-400" :
                member.workload < 70 ? "bg-indigo-500/20 text-indigo-400" :
                "bg-emerald-500/20 text-emerald-400"
              )}>
                {member.workload}%
              </span>
            </div>

            <div className="space-y-4 relative z-10">
              <div>
                <div className="flex justify-between text-[10px] text-gray-500 mb-1 uppercase tracking-wider">
                  <span>Capacity Line</span>
                  <span>100%</span>
                </div>
                <div className="progress-bar relative">
                  {/* Goal Line */}
                  <div className="absolute top-0 bottom-0 left-[75%] border-l border-white/20 z-10"></div>
                  
                  <div className={cn(
                    "progress-fill",
                    member.workload > 100 ? "bg-rose-500" : "bg-[#6366F1]"
                  )} style={{ width: `${Math.min(member.workload, 100)}%` }}></div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {member.skills.map(skill => (
                  <span key={skill} className="px-2 py-1 bg-white/5 text-gray-300 rounded text-[10px] font-medium border border-white/10">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
