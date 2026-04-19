import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Layers, MessageSquare, TrendingUp, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export function Product() {
  const lanes = ['Now', 'Next', 'Later'];
  const [activeLane, setActiveLane] = useState('Now');

  const features = [
    { id: 'f1', title: 'AI Predictive Resource Allocation', lane: 'Now', impact: 9, effort: 7, status: 'dev' },
    { id: 'f2', title: 'Figma Integration', lane: 'Now', impact: 6, effort: 5, status: 'design' },
    { id: 'f3', title: 'Voice-to-task Conversion', lane: 'Next', impact: 8, effort: 8, status: 'ideation' },
    { id: 'f4', title: 'Slack Notifications v2', lane: 'Later', impact: 5, effort: 3, status: 'backlog' },
  ];

  return (
    <div className="flex-1 p-6 lg:p-8 overflow-y-auto w-full h-[100vh]">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            Product Roadmap
            <span className="bg-indigo-500/20 text-[#6366F1] text-xs px-2 py-0.5 rounded font-mono border border-indigo-500/20">v2.4 Phase</span>
          </h1>
          <p className="text-sm text-gray-400">Ideation → Validation → Development → Scale</p>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-white/5 mb-8 px-2">
        {['Roadmap', 'Features', 'Feedback', 'Releases'].map((tab, i) => (
          <button 
            key={tab}
            className={cn(
              "pb-3 text-sm font-medium border-b-2 transition-colors",
              i === 0 ? "border-[#6366F1] text-[#6366F1]" : "border-transparent text-gray-400 hover:text-white"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Roadmap Swimlanes Container */}
      <div className="flex flex-col gap-6">
        {lanes.map((lane) => (
          <div key={lane} className="glass rounded-2xl p-6 relative overflow-hidden group">
            {lane === 'Now' && (
               <div className="absolute top-0 left-0 w-2 h-full bg-[#6366F1]"></div>
            )}
            
            <h2 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
              {lane} 
              <span className="text-xs font-mono text-gray-500">
                ({features.filter(f => f.lane === lane).length})
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.filter(f => f.lane === lane).map(feature => (
                <FeatureCard key={feature.id} feature={feature} />
              ))}
              
              {lane === 'Now' && (
                <button className="glass border-dashed border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-zinc-500 hover:text-zinc-300 hover:border-white/20 transition-all min-h-[140px] group-hover:bg-white/5">
                  <Layers className="w-6 h-6 mb-2" />
                  <span className="text-sm font-medium">Add Feature</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureCard({ feature }: any) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div 
        onClick={() => setIsOpen(true)}
        className="glass glass-hover rounded-xl p-5 cursor-pointer relative overflow-hidden transition-all w-full flex flex-col min-h-[140px]"
      >
        <div className="flex justify-between items-start mb-3">
          <span className={cn(
            "px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider",
            feature.status === 'dev' ? 'bg-indigo-500/20 text-indigo-400' :
            feature.status === 'design' ? 'bg-[#A855F7]/20 text-[#A855F7]' :
            'bg-gray-500/20 text-gray-400'
          )}>
            {feature.status}
          </span>
          {feature.impact > 7 && (
            <Sparkles className="w-4 h-4 text-[#A855F7]" />
          )}
        </div>
        
        <h3 className="font-semibold text-white mb-4">{feature.title}</h3>
        
        <div className="flex items-center gap-4 mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-gray-400" title="RICE Impact">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            <span>I:{feature.impact}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-400" title="Effort">
            <Layers className="w-3.5 h-3.5 text-rose-400" />
            <span>E:{feature.effort}</span>
          </div>
        </div>
      </div>

      {/* Feature Detail Drawer (Modal) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Modal */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-2xl bg-[#080808] border border-white/10 rounded-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
               <div className="p-6 border-b border-white/5">
                 <div className="flex items-center gap-2 mb-3">
                   <span className="px-2 py-0.5 rounded text-xs bg-indigo-500/20 text-[#6366F1] uppercase font-bold">{feature.status}</span>
                   <span className="text-sm text-gray-500 px-2">Roadmap • {feature.lane}</span>
                 </div>
                 <h2 className="text-2xl font-bold text-white mb-2">{feature.title}</h2>
                 <p className="text-gray-400 text-sm">Detailed specification and tracking for this feature.</p>
               </div>

               <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 overflow-y-auto">
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-300 mb-2">Description</h4>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        This feature enables advanced AI-driven predictions for resource allocations based on historical data, upcoming deadlines, and current team workloads. It integrates tightly with the Resource Planning dashboard.
                      </p>
                    </div>

                    <div className="glass rounded-xl p-4 bg-indigo-500/5 border-indigo-500/20">
                      <div className="flex items-center gap-2 mb-2 text-indigo-300">
                        <Sparkles className="w-4 h-4" />
                        <span className="font-semibold text-sm">AI Product Success Prediction</span>
                      </div>
                      <p className="text-xs text-indigo-200/70 mb-3">Based on current market trends and internal velocity, this feature has an 85% probability of driving user engagement up by 15%.</p>
                      <button className="text-xs font-medium bg-[#6366F1] hover:bg-[#A855F7] text-white px-3 py-1.5 rounded-lg transition-colors shadow-lg shadow-indigo-500/20">
                        View Deep Analysis
                      </button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Metrics (RICE)</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-400">Reach</span>
                          <span className="font-medium text-gray-200">8.0</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-400">Impact</span>
                          <span className="font-medium text-emerald-400">{feature.impact}.0</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-400">Confidence</span>
                          <span className="font-medium text-gray-200">75%</span>
                        </div>
                        <div className="flex justify-between items-center text-sm pt-2 border-t border-white/5">
                          <span className="text-gray-400">Effort</span>
                          <span className="font-medium text-rose-400">{feature.effort}.0</span>
                        </div>
                      </div>
                    </div>
                  </div>
               </div>

               <div className="p-4 border-t border-white/5 bg-black/20 flex justify-end gap-3">
                 <button onClick={() => setIsOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white transition-colors">Close</button>
                 <button className="px-4 py-2 rounded-lg text-sm font-medium bg-[#6366F1] text-white hover:bg-[#A855F7] shadow-lg shadow-indigo-500/20 transition-all">Save Changes</button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
