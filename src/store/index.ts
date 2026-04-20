import { create } from 'zustand';

export type ViewType = 
  | 'dashboard' | 'projects' | 'resources' | 'product' | 'analytics' | 'ai-assistant' | 'settings'
  | 'digital-twin' | 'auto-execute' | 'org-dna' | 'knowledge-graph' | 'decision-intel' 
  | 'goals' | 'experimentation' | 'radar' | 'collaboration' | 'command-center' 
  | 'marketplace' | 'governance' | 'energy' | 'memory' | 'sales-crm'
  | 'marketing' | 'communication' | 'automation';

export type TaskStatus = 'backlog' | 'in-progress' | 'review' | 'done';

export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: TaskStatus;
  assignee: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
}

export interface Project {
  id: string;
  name: string;
  status: 'on-track' | 'delayed' | 'at-risk';
  progress: number;
  budgetUsed: number;
  timeElapsed: number;
}

export interface Member {
  id: string;
  name: string;
  role: string;
  workload: number; // 0-100%
  skills: string[];
  avatar: string;
}

interface AppState {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  // Data
  projects: Project[];
  tasks: Task[];
  members: Member[];
  // Actions
  moveTask: (taskId: string, newStatus: TaskStatus) => void;
}

export const useStore = create<AppState>((set) => ({
  currentView: 'dashboard',
  setCurrentView: (view) => set({ currentView: view }),
  
  projects: [
    { id: '1', name: 'Neuro Platform MVP', status: 'on-track', progress: 82, budgetUsed: 65, timeElapsed: 70 },
    { id: '2', name: 'Fintech Mobile App', status: 'at-risk', progress: 41, budgetUsed: 60, timeElapsed: 85 },
    { id: '3', name: 'AI Recommendations API', status: 'delayed', progress: 60, budgetUsed: 50, timeElapsed: 55 },
  ],
  
  tasks: [
    { id: 't1', projectId: '1', title: 'Design System Implementation', status: 'done', assignee: 'm1', dueDate: '2026-04-10', priority: 'high' },
    { id: 't2', projectId: '1', title: 'Auth API integration', status: 'review', assignee: 'm2', dueDate: '2026-04-15', priority: 'high' },
    { id: 't3', projectId: '1', title: 'Dashboard widgets', status: 'in-progress', assignee: 'm3', dueDate: '2026-04-20', priority: 'medium' },
    { id: 't4', projectId: '1', title: 'AI Assistant Panel', status: 'backlog', assignee: 'm4', dueDate: '2026-04-25', priority: 'high' },
    { id: 't5', projectId: '1', title: 'Resource Heatmap', status: 'backlog', assignee: 'm1', dueDate: '2026-04-28', priority: 'medium' },
  ],
  
  members: [
    { id: 'm1', name: 'Alex Rivera', role: 'UX Engineer', workload: 85, skills: ['React', 'Framer'], avatar: 'https://i.pravatar.cc/150?u=m1' },
    { id: 'm2', name: 'Sarah Chen', role: 'Backend Dev', workload: 110, skills: ['Node.js', 'PostgreSQL'], avatar: 'https://i.pravatar.cc/150?u=m2' },
    { id: 'm3', name: 'Jordan Smith', role: 'Data Scientist', workload: 60, skills: ['Python', 'ML'], avatar: 'https://i.pravatar.cc/150?u=m3' },
    { id: 'm4', name: 'Priya Patel', role: 'Product Manager', workload: 90, skills: ['Agile', 'Strategy'], avatar: 'https://i.pravatar.cc/150?u=m4' },
  ],

  moveTask: (taskId, newStatus) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
  })),
}));
