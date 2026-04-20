import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Users, 
  Sparkles, 
  Link2, 
  Bell, 
  ShieldCheck, 
  Palette,
  Search,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

export function Settings() {
  const [activeTab, setActiveTab] = useState('workspace');

  const tabs = [
    { id: 'workspace', label: 'Workspace', icon: Building2 },
    { id: 'users', label: 'Users & Roles', icon: Users },
    { id: 'ai', label: 'AI Settings', icon: Sparkles },
    { id: 'integrations', label: 'Integrations', icon: Link2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: ShieldCheck },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  return (
    <div className="flex-1 overflow-y-auto w-full h-[100vh] flex">
      {/* Settings Sidebar */}
      <div className="w-64 border-r border-white/5 bg-white/[0.02] p-6 flex flex-col h-full hidden md:flex">
        <h2 className="text-xl font-bold text-white mb-6">Settings</h2>
        
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search settings..." 
            className="w-full bg-black/20 border border-white/10 rounded-md pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-indigo-500/50 transition-colors text-white"
          />
        </div>

        <nav className="flex-1 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                activeTab === tab.id 
                  ? "bg-indigo-500/10 text-[#6366F1]" 
                  : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Settings Content */}
      <div className="flex-1 p-6 lg:p-10 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">AI Settings</h1>
          <p className="text-sm text-gray-400">Control how Neuro AI interacts with your workspace data and automates actions.</p>
        </div>

        <div className="space-y-6">
          {/* AI Aggressiveness */}
          <section className="glass rounded-2xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Automation Level</h3>
            <div className="space-y-3">
              {[
                { id: '1', title: 'Passive Assistance', desc: 'AI only acts when explicitly asked. Requires manual approval for all changes.' },
                { id: '2', title: 'Smart Suggestions', desc: 'AI proactively suggests optimizations but waits for your approval to apply them.', active: true },
                { id: '3', title: 'Autonomous Execution', desc: 'AI automatically reallocates resources and adjusts timelines based on confidence scores.' },
              ].map(level => (
                <div key={level.id} className={cn(
                  "p-4 rounded-xl border flex items-start gap-4 cursor-pointer transition-all",
                  level.active ? "bg-indigo-500/5 border-indigo-500/30" : "bg-white/5 border-white/5 hover:border-white/10"
                )}>
                  <div className={cn(
                    "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5",
                    level.active ? "border-[#6366F1]" : "border-gray-600"
                  )}>
                    {level.active && <div className="w-2.5 h-2.5 bg-[#6366F1] rounded-full" />}
                  </div>
                  <div>
                    <h4 className={cn("text-sm font-semibold mb-1", level.active ? "text-indigo-300" : "text-gray-200")}>{level.title}</h4>
                    <p className="text-xs text-gray-400 leading-relaxed">{level.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Feature Toggles */}
          <section className="glass rounded-2xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Capabilities</h3>
            <div className="space-y-0 divide-y divide-white/5 border border-white/5 rounded-xl bg-black/20">
              
              <div className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-200">Auto Task Creation</h4>
                  <p className="text-xs text-gray-500 mt-1">Allow AI to break down features into subtasks.</p>
                </div>
                <div className="w-10 h-6 bg-indigo-500 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm" />
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-200">Predictive Alerts</h4>
                  <p className="text-xs text-gray-500 mt-1">Receive early warnings for project delays and budget overruns.</p>
                </div>
                <div className="w-10 h-6 bg-indigo-500 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm" />
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-200">Smart Scheduling</h4>
                  <p className="text-xs text-gray-500 mt-1">Automatically suggest optimal sprint timelines.</p>
                </div>
                <div className="w-10 h-6 bg-white/10 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-gray-400 rounded-full absolute top-1 left-1 shadow-sm" />
                </div>
              </div>

            </div>
          </section>

          {/* Data Scope */}
          <section className="glass rounded-2xl p-6 border border-white/5">
            <div className="flex items-center justify-between mb-4">
               <div>
                 <h3 className="text-lg font-semibold text-white">Data Scope</h3>
                 <p className="text-xs text-gray-400 mt-0.5">Manage what data the AI can access.</p>
               </div>
               <button className="text-xs px-3 py-1.5 bg-white/5 border border-white/10 rounded-md text-gray-300 hover:text-white transition-colors">
                 Manage Access
               </button>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <p>AI model is isolated to this workspace. Data is not used for global training.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
