import { motion } from 'motion/react';
import { Network, Zap, Workflow, Share2, Play, Plus, Server, Database, ArrowRight } from 'lucide-react';

export function AutomationEngine() {
  return (
    <div className="flex-1 w-full h-[100vh] flex flex-col pt-6 overflow-hidden bg-[#0A0A0A]">
      <header className="px-6 lg:px-8 mb-6 shrink-0 flex justify-between items-center z-20 relative">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-orange-500/20 rounded-lg text-orange-400">
              <Workflow className="w-5 h-5" />
            </div>
            Automation Engine
          </h1>
          <p className="text-sm text-gray-400 mt-1">No-code workflow & autonomous event triggers.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-semibold transition-colors border border-white/10">
            <Play className="w-4 h-4" /> Test Flow
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-sm font-semibold transition-all shadow-[0_0_15px_rgba(234,88,12,0.3)]">
            <Server className="w-4 h-4" /> Publish
          </button>
        </div>
      </header>

      {/* Infinite Canvas UI Simulation */}
      <div className="flex-1 relative overflow-hidden bg-[#050505] rounded-tl-3xl border-t border-l border-white/5 cursor-grab active:cursor-grabbing">
         
         {/* Grid Background */}
         <div className="absolute inset-0 z-0 opacity-20" style={{
           backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)`,
           backgroundSize: '32px 32px'
         }}></div>

         {/* Visual Nodes */}
         <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="relative w-full max-w-4xl h-[600px]">
              
              {/* Trigger Node */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-10 left-1/2 -translate-x-1/2 w-64 glass bg-[#0A0A0A] border border-orange-500/30 rounded-xl shadow-xl shadow-orange-500/10 p-4 z-20"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-1.5 bg-orange-500/20 rounded-md text-orange-400"><Zap className="w-4 h-4" /></div>
                  <h4 className="text-sm font-bold text-white tracking-tight">Lead Status Change</h4>
                </div>
                <div className="text-xs text-gray-400 p-2 bg-black/40 rounded border border-white/5">
                  When deal moves to: <span className="text-emerald-400 font-semibold">Closed Won</span>
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full border-4 border-[#050505] z-30"></div>
              </motion.div>

              {/* Edge 1 */}
              <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
                 <path d="M 448 100 L 448 160 C 448 180, 250 180, 250 200 L 250 220" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
                 <path d="M 448 100 L 448 160 C 448 180, 646 180, 646 200 L 646 220" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
                 
                 {/* Animated pulses along edges */}
                 <motion.circle r="3" fill="#F97316" 
                    animate={{ offsetDistance: ["0%", "100%"] }} 
                    style={{ offsetPath: `path('M 448 100 L 448 160 C 448 180, 250 180, 250 200 L 250 220')` }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                 />
              </svg>

              {/* Condition Node Left */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="absolute top-56 left-[122px] w-64 glass bg-[#0A0A0A] border border-blue-500/30 rounded-xl shadow-xl p-4 z-20"
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#050505] rounded-full border-4 border-blue-500 z-30"></div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-1.5 bg-blue-500/20 rounded-md text-blue-400"><Database className="w-4 h-4" /></div>
                  <h4 className="text-sm font-bold text-white tracking-tight">Sync to ERP</h4>
                </div>
                <div className="text-xs text-gray-400 p-2 bg-black/40 rounded border border-white/5">
                  Create customer record in Oracle NetSuite
                </div>
              </motion.div>

              {/* Action Node Right */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute top-56 right-[122px] w-64 glass bg-[#0A0A0A] border border-purple-500/30 rounded-xl shadow-xl p-4 z-20"
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#050505] rounded-full border-4 border-purple-500 z-30"></div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-1.5 bg-purple-500/20 rounded-md text-purple-400"><Share2 className="w-4 h-4" /></div>
                  <h4 className="text-sm font-bold text-white tracking-tight">Slack Alert</h4>
                </div>
                <div className="text-xs text-gray-400 p-2 bg-black/40 rounded border border-white/5">
                  Send payload to #sales-wins
                </div>
              </motion.div>

              {/* Floating Add Button */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute top-[400px] left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center hover:bg-white/5 cursor-pointer transition-colors z-20 bg-[#050505]"
              >
                 <Plus className="w-6 h-6 text-gray-500" />
              </motion.div>

            </div>
         </div>
      </div>
    </div>
  );
}
