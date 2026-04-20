import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Calendar, 
  Search, 
  MousePointerClick,
  Activity,
  Zap,
  Target
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';

const mockPerformanceData = [
  { name: 'W1', value: 30, expected: 40 },
  { name: 'W2', value: 45, expected: 50 },
  { name: 'W3', value: 65, expected: 60 },
  { name: 'W4', value: 85, expected: 70 },
  { name: 'W5', value: 110, expected: 80 },
];

export function Analytics() {
  return (
    <div className="flex-1 p-6 lg:p-8 overflow-y-auto w-full h-[100vh]">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 px-2">
        <div>
          <h1 className="text-2xl font-bold text-white">Decision Intelligence</h1>
          <p className="text-sm text-gray-400">Advanced analytics and AI-driven predictions.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Ask data (e.g., 'Why did velocity drop?')" 
              className="w-full md:w-80 bg-white/5 border border-white/10 rounded-md pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-indigo-500/50 transition-colors text-white"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-md text-xs font-medium transition-colors">
            <Calendar className="w-4 h-4" />
            This Quarter
          </button>
        </div>
      </header>

      {/* AI Insights Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {[
          { icon: AlertTriangle, title: 'Project Alpha Delayed', text: 'Misses deadline by 5 days', color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { icon: TrendingDown, title: 'Budget Alert', text: 'Overspending by 18%', color: 'text-rose-400', bg: 'bg-rose-500/10' },
          { icon: TrendingUp, title: 'Feature Success', text: 'Chat outperforming by 22%', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { icon: Activity, title: 'Productivity Drop', text: 'Team velocity down 12%', color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
        ].map((insight, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="glass rounded-xl p-4 flex items-start gap-4 border border-white/5 hover:border-white/10 transition-colors cursor-pointer group"
          >
            <div className={`p-2.5 rounded-lg ${insight.bg} ${insight.color} shrink-0`}>
              <insight.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-sm text-gray-200">{insight.title}</h4>
              <p className="text-xs text-gray-400 mt-0.5">{insight.text}</p>
              <button className="text-[10px] font-bold text-indigo-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
                Fix with AI →
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {[
          { label: 'Completion Rate', value: '84%', trend: '+4%', isPositive: true },
          { label: 'Resource Utilization', value: '92%', trend: '-2%', isPositive: false },
          { label: 'Budget Efficiency', value: '105%', trend: '-5%', isPositive: false },
          { label: 'Product Velocity', value: '42 pts', trend: '+12%', isPositive: true },
          { label: 'Release Stability', value: '99.9%', trend: '+0.1%', isPositive: true },
        ].map((kpi, i) => (
          <div key={i} className="glass rounded-xl p-4 border border-white/5">
            <p className="text-xs text-gray-400 mb-2">{kpi.label}</p>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold text-white">{kpi.value}</span>
              <span className={`text-xs font-medium flex items-center mb-1 ${kpi.isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                {kpi.isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {kpi.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Deep Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Performance Intelligence */}
        <div className="glass rounded-2xl p-6 flex flex-col min-h-[350px]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="card-header">Performance Intelligence</h3>
            <button className="text-[10px] uppercase font-bold text-gray-500 hover:text-white">Detailed Report</button>
          </div>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height={250} minWidth={0}>
              <AreaChart data={mockPerformanceData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A855F7" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(5, 5, 5, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#E5E7EB' }}
                />
                <Area type="monotone" dataKey="expected" stroke="#A855F7" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorExpected)" name="Expected" />
                <Area type="monotone" dataKey="value" stroke="#6366F1" fillOpacity={1} fill="url(#colorActual)" name="Actual" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Engine */}
        <div className="glass rounded-2xl p-6 flex flex-col border-rose-500/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="card-header flex items-center gap-2 text-rose-400">
              <Zap className="w-4 h-4" />
              Risk Engine Prediction
            </h3>
            <span className="bg-rose-500/20 text-rose-400 text-xs px-2 py-0.5 rounded font-mono font-bold">RISK: 78/100</span>
          </div>
          
          <div className="space-y-4 mb-6">
             <div className="p-4 bg-white/5 border border-white/5 rounded-xl">
               <p className="text-sm font-medium text-gray-200 mb-2">Simulated Outcome</p>
               <p className="text-xs text-gray-400 leading-relaxed italic">
                 "If we delay the Auth Integration feature, the beta launch will move by 2 weeks. Waitlist conversion probability will drop by 14%."
               </p>
             </div>
             
             <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
               <p className="text-sm font-medium text-indigo-300 mb-2">AI Recommendation</p>
               <p className="text-xs text-indigo-200/70">
                 Adding 1 backend developer from 'Project Beta' to 'Auth Integration' reduces delay risk by 40% with minimal collateral impact.
               </p>
               <button className="mt-3 px-3 py-1.5 bg-[#6366F1] text-white text-xs font-medium rounded-md hover:bg-[#A855F7] transition-colors">
                 Simulate Reallocation
               </button>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
