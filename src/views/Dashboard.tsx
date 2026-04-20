import { Bell, Search, AlertCircle, CheckCircle2, TrendingUp, AlertTriangle, Sparkles, Users, Rocket } from 'lucide-react';
import { useStore } from '../store';
import { motion } from 'motion/react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { cn } from '../lib/utils';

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
  const { projects, members } = useStore();

  return (
    <div className="flex-1 p-6 lg:p-8 overflow-y-auto w-full h-[100vh]">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 px-2">
        <div>
          <h1 className="text-2xl font-bold text-white">Welcome back, Alex</h1>
          <p className="text-sm text-gray-400">Here's what's happening across your workspace.</p>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64 hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="⌘K to Search" 
              className="w-full bg-white/5 border border-white/10 rounded-md pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-indigo-500/50 transition-colors text-white"
            />
          </div>
          <button className="p-2.5 rounded-md bg-white/5 border border-white/10 hover:bg-white/10 transition-colors relative">
            <Bell className="w-5 h-5 text-gray-400" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-indigo-500 rounded-full"></span>
          </button>
        </div>
      </header>

      {/* AI Insights Hero */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="ai-gradient rounded-2xl p-6 mb-8 relative overflow-hidden glow-shadow"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-2 text-white">
          <Sparkles className="w-5 h-5" />
          Project Pulse: 3 critical bottlenecks detected.
        </h2>
        
        <p className="text-white/80 text-sm mb-6 max-w-2xl">
          AI suggests reallocating resources to prevent task delays and optimize workflows. Predictive ROI: +12% efficiency.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 border border-white/20 rounded-xl p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">1 Project at risk</p>
              <p className="text-xs text-white/80 mt-1">Fintech Mobile App is trending over budget by 12%.</p>
              <button className="text-[11px] font-bold text-white mt-2 hover:underline uppercase tracking-wider">Analyze & Fix</button>
            </div>
          </div>
          
          <div className="bg-white/10 border border-white/20 rounded-xl p-4 flex items-start gap-3">
            <Users className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">Optimize Team Allocation</p>
              <p className="text-xs text-white/80 mt-1">Sarah Chen is at 110% capacity. Reassign 2 tasks to Jordan?</p>
              <button className="text-[11px] font-bold text-white mt-2 hover:underline uppercase tracking-wider">Apply Suggestion</button>
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-xl p-4 flex items-start gap-3">
            <Rocket className="w-5 h-5 text-white shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-white">Launch Readiness</p>
              <p className="text-xs text-white/80 mt-1">Neuro Platform MVP is 82% complete. On track for next Friday.</p>
              <button className="text-[11px] font-bold text-white mt-2 hover:underline uppercase tracking-wider">View Roadmap</button>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-8 gap-6 mb-8">
        {/* Projects Overview */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="card-header">Active Projects</h3>
            <span className="text-[10px] text-gray-500 cursor-pointer">VIEW ALL</span>
          </div>
          
          <div className="space-y-4 flex-1">
            {projects.map(project => (
              <div key={project.id} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center text-lg",
                  project.status === 'on-track' ? 'bg-emerald-500/20 text-emerald-400' :
                  project.status === 'at-risk' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-indigo-500/20 text-indigo-400'
                )}>
                   {project.status === 'on-track' ? '⬢' : project.status === 'at-risk' ? '▲' : '◆'}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-white">{project.name}</span>
                    <span className={cn(
                      "text-xs",
                      project.status === 'on-track' ? 'text-gray-400' :
                      project.status === 'at-risk' ? 'text-amber-500' :
                      'text-indigo-400'
                    )}>
                      {project.status === 'on-track' ? `${project.progress}%` : 'Delayed'}
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div className={cn(
                      "progress-fill",
                      project.status === 'on-track' ? 'bg-emerald-500' :
                      project.status === 'at-risk' ? 'bg-amber-500' :
                      'bg-indigo-500'
                    )} style={{ width: `${project.progress}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Velocity / Activity Chart */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="card-header">Team Velocity</h3>
            <span className="text-xs font-medium bg-white/5 border border-white/10 px-2 py-1 rounded-md text-gray-300">This Week</span>
          </div>
          <div className="flex-1 w-full min-h-[250px]">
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
                <Area type="monotone" dataKey="value" stroke="#6366F1" fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.section>
      </div>

    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    'on-track': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'delayed': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    'at-risk': 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  }[status] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';

  const format = status.replace('-', ' ');
  
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border ${styles}`}>
      {format}
    </span>
  );
}
