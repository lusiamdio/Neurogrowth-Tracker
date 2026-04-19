import { 
  LayoutDashboard, 
  FolderKanban, 
  Users, 
  Rocket, 
  LineChart, 
  Sparkles, 
  Settings 
} from 'lucide-react';
import { useStore, type ViewType } from '../store';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const navItems: { id: ViewType; label: string; icon: any }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'resources', label: 'Resources', icon: Users },
  { id: 'product', label: 'Product', icon: Rocket },
  { id: 'analytics', label: 'Analytics', icon: LineChart },
  { id: 'ai-assistant', label: 'AI Assistant', icon: Sparkles },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const { currentView, setCurrentView } = useStore();

  return (
    <div className="w-20 lg:w-64 h-screen bg-[#080808] border-r border-white/10 flex flex-col transition-all duration-300 z-10 sticky top-0">
      <div className="p-6 mb-4 flex items-center gap-2">
        <div className="w-6 h-6 ai-gradient rounded-md flex items-center justify-center shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="font-bold text-lg hidden lg:block tracking-tight">NeuroGrowth</span>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
              currentView === item.id 
                ? "bg-white/5 text-white" 
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon className={cn("w-5 h-5 shrink-0 transition-colors", currentView === item.id ? "text-indigo-400 opacity-70" : "text-gray-500 group-hover:text-gray-400")} />
            <span className="hidden lg:block text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="glass p-3 rounded-xl hidden lg:block mb-4">
          <div className="text-[10px] text-indigo-400 font-bold mb-1 uppercase">AI Capacity</div>
          <div className="text-xs text-gray-300">Node Sync: 98%</div>
          <div className="mt-2 progress-bar">
            <div className="progress-fill" style={{ width: '98%' }}></div>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 cursor-pointer transition-colors">
          <div className="w-8 h-8 rounded-full bg-indigo-900 border border-indigo-500/50 flex items-center justify-center text-xs shrink-0 font-medium">JD</div>
          <div className="hidden lg:block text-left">
            <p className="text-sm font-medium text-gray-200">Alex Admin</p>
            <p className="text-xs text-gray-500">Workspace Owner</p>
          </div>
        </div>
      </div>
    </div>
  );
}
