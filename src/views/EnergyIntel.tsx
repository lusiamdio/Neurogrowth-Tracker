import { motion } from 'motion/react';
import { BatteryCharging, Zap, Coffee, Clock, BrainCircuit, Activity } from 'lucide-react';

export function EnergyIntel() {
  const teamEnergy = [
    { name: 'Frontend Guild', score: 82, trend: '+4%', focusTime: '4.2h/day', meetings: '1.5h/day', state: 'optimal' },
    { name: 'Backend Services', score: 45, trend: '-12%', focusTime: '1.8h/day', meetings: '4.5h/day', state: 'burnout' },
    { name: 'Design Team', score: 94, trend: '+2%', focusTime: '5.5h/day', meetings: '1.0h/day', state: 'flow' },
  ];

  return (
    <div className="flex-1 p-6 lg:p-10 overflow-y-auto w-full h-[100vh] flex flex-col">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400">
            <BatteryCharging className="w-5 h-5" />
          </div>
          Energy & Focus Intelligence
        </h1>
        <p className="text-sm text-gray-400 mt-1">Tracking cognitive load, meeting fatigue, and flow states.</p>
      </header>

      {/* Main Alert Insight */}
      <div className="glass p-5 rounded-2xl border border-rose-500/30 bg-rose-500/5 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 blur-[50px] rounded-full pointer-events-none" />
        <div className="flex gap-4 items-start relative z-10">
          <div className="p-3 bg-rose-500/20 text-rose-400 rounded-xl shrink-0">
             <Activity className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-semibold flex items-center gap-2 mb-1">
              Critical Cognitive Overload Detected
              <span className="px-2 py-0.5 bg-rose-500/20 text-rose-400 text-[10px] uppercase font-bold rounded">High Impact</span>
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
              Backend Services team has averaged <strong>4.5 hours of meetings daily</strong> this week. Context switching has reduced their available deep work capacity by 60%.
            </p>
          </div>
        </div>
        <button className="px-5 py-2.5 bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold rounded-xl shadow-lg shadow-rose-500/20 transition-all shrink-0">
          Auto-Cancel Non-Essential Syncs
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Analytics Pillar */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <h3 className="text-lg font-semibold text-white">Guild Health Index</h3>
          
          <div className="space-y-4">
            {teamEnergy.map((team, idx) => (
              <motion.div 
                key={team.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`p-5 rounded-2xl border ${team.state === 'burnout' ? 'bg-rose-500/5 border-rose-500/20' : 'glass border-white/5'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-base font-medium text-white mb-1">{team.name}</h4>
                    <div className="flex gap-3 text-xs">
                      <span className="text-gray-400 flex items-center gap-1"><BrainCircuit className="w-3 h-3 text-emerald-400" /> {team.focusTime} Deep Work</span>
                      <span className="text-gray-400 flex items-center gap-1"><Coffee className="w-3 h-3 text-rose-400" /> {team.meetings} Meetings</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`text-2xl font-bold ${team.state === 'burnout' ? 'text-rose-400' : team.state === 'flow' ? 'text-emerald-400' : 'text-blue-400'}`}>
                      {team.score}/100
                    </span>
                    <span className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">{team.state} State</span>
                  </div>
                </div>

                <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${team.score}%` }}
                    transition={{ duration: 1, delay: 0.2 + (idx * 0.1) }}
                    className={`h-full rounded-full ${team.state === 'burnout' ? 'bg-rose-500' : team.state === 'flow' ? 'bg-emerald-500' : 'bg-blue-500'}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar Insights */}
        <div className="flex flex-col gap-6">
          <div className="glass rounded-2xl border border-white/5 p-6 h-full">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">OS Recommendations</h3>
            
            <div className="space-y-6">
              <div className="relative pl-4 border-l-2 border-indigo-500">
                <h4 className="text-sm font-medium text-white mb-1">Enforce "No-Meeting Wednesday"</h4>
                <p className="text-xs text-gray-400 mb-3">Would instantly recover 38 hours of collective focus time across the org.</p>
                <button className="text-xs text-indigo-400 font-semibold hover:text-indigo-300">Apply Policy globally &rarr;</button>
              </div>

              <div className="relative pl-4 border-l-2 border-emerald-500">
                <h4 className="text-sm font-medium text-white mb-1">Optimize CI/CD Wait Times</h4>
                <p className="text-xs text-gray-400 mb-3">Engineers are context switching 5x daily waiting for builds. Suggest upgrading build runner nodes.</p>
                <button className="text-xs text-emerald-400 font-semibold hover:text-emerald-300">Review Infrastructure &rarr;</button>
              </div>

              <div className="relative pl-4 border-l-2 border-amber-500">
                <h4 className="text-sm font-medium text-white mb-1">Vacation Deficit</h4>
                <p className="text-xs text-gray-400 mb-3">4 key leads haven't taken PTO in 8 months. High flight risk.</p>
                <button className="text-xs text-amber-400 font-semibold hover:text-amber-300">Send Auto-Nudges &rarr;</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
