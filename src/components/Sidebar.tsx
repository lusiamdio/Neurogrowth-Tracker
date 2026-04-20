import { 
  LayoutDashboard, 
  FolderKanban, 
  Users, 
  Rocket, 
  LineChart, 
  Sparkles, 
  Settings,
  GitBranch,
  Dna,
  Network,
  Scale,
  Target,
  FlaskConical,
  Radar,
  Radio,
  Mic,
  Blocks,
  ShieldCheck,
  BatteryCharging,
  BrainCircuit,
  Cpu,
  Briefcase
} from 'lucide-react';
import { useStore, type ViewType } from '../store';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const navItems: { id: ViewType; label: string; icon: any }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projects', label: 'Core Projects', icon: FolderKanban },
  { id: 'resources', label: 'Resource OS', icon: Users },
  { id: 'product', label: 'Product OS', icon: Rocket },
  { id: 'analytics', label: 'Decision Intel', icon: LineChart },
  { id: 'ai-assistant', label: 'AI COO', icon: Sparkles },
];

const growthItems: { id: string; label: string; icon: any }[] = [
  { id: 'sales-crm', label: 'Sales CRM', icon: Briefcase },
  { id: 'marketing', label: 'Marketing Funnels', icon: Network },
  { id: 'communication', label: 'Omnichannel Hub', icon: Dna },
  { id: 'automation', label: 'Automation Flow', icon: GitBranch },
];

const advancedSystems: { id: string; label: string; icon: any }[] = [
  { id: 'digital-twin', label: 'Digital Twin', icon: GitBranch },
  { id: 'auto-execute', label: 'Autonomous Eng', icon: Cpu },
  { id: 'knowledge-graph', label: 'Knowledge Graph', icon: Network },
  { id: 'marketplace', label: 'AI Plugins', icon: Blocks },
  { id: 'command-center', label: 'Voice Command', icon: Mic },
  { id: 'energy', label: 'Energy Intel', icon: BatteryCharging },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const { currentView, setCurrentView } = useStore();

  return (
    <div className="w-20 lg:w-64 h-screen bg-[#050505] border-r border-[#1a1a1a] flex flex-col transition-all duration-300 z-10 sticky top-0 custom-scrollbar overflow-y-auto">
      <div className="p-6 mb-2 flex items-center gap-3">
        <div className="w-8 h-8 ai-gradient rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-lg hidden lg:block tracking-tight text-[#E5E7EB]">Neuro OS</span>
      </div>

      <nav className="px-4 space-y-[2px] mb-6">
        <div className="text-[10px] font-semibold text-[#808080] uppercase tracking-wider mb-3 px-2 hidden lg:block">System Operations</div>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
              currentView === item.id 
                ? "bg-[#1f1f1f] text-white shadow-sm" 
                : "text-[#808080] hover:bg-[#1a1a1a] hover:text-[#d4d4d4]"
            )}
          >
            <item.icon className={cn("w-4 h-4 shrink-0 transition-colors", currentView === item.id ? "text-[#6366F1]" : "text-[#808080] group-hover:text-[#a3a3a3]")} />
            <span className="hidden lg:block text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <nav className="px-4 space-y-[2px] mb-6">
        <div className="text-[10px] font-semibold text-[#808080] uppercase tracking-wider mb-3 px-2 hidden lg:block">Growth & CRM</div>
        {growthItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id as any)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
              currentView === item.id 
                ? "bg-[#1f1f1f] text-white shadow-sm" 
                : "text-[#808080] hover:bg-[#1a1a1a] hover:text-[#d4d4d4]"
            )}
          >
            <item.icon className={cn("w-4 h-4 shrink-0 transition-colors", currentView === item.id ? "text-pink-400" : "text-[#808080] group-hover:text-[#a3a3a3]")} />
            <span className="hidden lg:block text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <nav className="flex-1 px-4 space-y-[2px] pb-4">
        <div className="text-[10px] font-semibold text-[#808080] uppercase tracking-wider mb-3 px-2 hidden lg:block">Advanced Engines</div>
        {advancedSystems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id as any)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-1.5 rounded-md transition-all duration-200 group relative",
              currentView === item.id 
                ? "bg-[#1f1f1f] text-white" 
                : "text-[#666666] hover:bg-[#141414] hover:text-[#a3a3a3]"
            )}
          >
            <item.icon className={cn("w-3.5 h-3.5 shrink-0 transition-colors", currentView === item.id ? "text-purple-400" : "text-[#4d4d4d] group-hover:text-[#666666]")} />
            <span className="hidden lg:block text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-[#1a1a1a] bg-[#050505] sticky bottom-0">
        <div className="p-3 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-[#2a2a2a] rounded-xl hidden lg:block mb-4 shadow-xl">
          <div className="flex justify-between items-center mb-1">
             <div className="text-[10px] text-fuchsia-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <BrainCircuit className="w-3 h-3" />
                Self-Optimizing
             </div>
             <div className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-pulse"></div>
          </div>
          <div className="text-[10px] text-[#808080] mt-1 space-y-1">
             <p>Learning from 243 decisions...</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#1a1a1a] cursor-pointer transition-colors border border-transparent hover:border-[#2a2a2a]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-900 to-purple-900 border border-indigo-500/30 flex items-center justify-center text-xs shrink-0 font-bold text-white shadow-inner">JD</div>
          <div className="hidden lg:block text-left">
            <p className="text-sm font-semibold text-[#E5E7EB]">Alex Admin</p>
            <p className="text-[10px] text-[#808080] uppercase tracking-wider font-medium mt-0.5">Workspace Owner</p>
          </div>
        </div>
      </div>
    </div>
  );
}
