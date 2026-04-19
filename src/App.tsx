import { ReactNode } from 'react';
import { Sidebar } from './components/Sidebar';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import { Dashboard } from './views/Dashboard';
import { ProjectsWorkspace } from './views/ProjectsWorkspace';
import { Resources } from './views/Resources';
import { Product } from './views/Product';
import { useStore } from './store';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function App() {
  const { currentView } = useStore();

  return (
    <div className="flex h-screen w-full bg-[#050505] text-[#E5E7EB] overflow-hidden font-sans selection:bg-indigo-500/30">
      <Sidebar />
      
      <main className="flex-1 relative flex flex-col min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.02, filter: 'blur(4px)' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex-1 w-full h-full"
          >
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'projects' && <ProjectsWorkspace />}
            {currentView === 'resources' && <Resources />}
            {currentView === 'product' && <Product />}
            {currentView === 'analytics' && <PlaceholderView title="Analytics Dashboard" />}
            {currentView === 'ai-assistant' && <PlaceholderView title="Full AI Workspace" icon={<Sparkles className="w-12 h-12 text-blue-500 mb-4" />} />}
            {currentView === 'settings' && <PlaceholderView title="Settings" />}
          </motion.div>
        </AnimatePresence>
      </main>

      {currentView !== 'ai-assistant' && <AIAssistantWidget />}
    </div>
  );
}

function PlaceholderView({ title, icon }: { title: string, icon?: ReactNode }) {
  return (
    <div className="flex-1 p-8 flex items-center justify-center h-full">
      <div className="text-center flex flex-col items-center">
        {icon || <div className="w-16 h-16 bg-white/5 rounded-2xl mb-4 border border-white/10" />}
        <h1 className="text-2xl font-bold text-gray-300">{title}</h1>
        <p className="text-gray-500 mt-2 max-w-sm mx-auto">This module is part of the premium tier functionality and is currently being built by the AI orchestrator.</p>
      </div>
    </div>
  );
}

