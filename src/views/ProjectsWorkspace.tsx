import { useState } from 'react';
import { useStore, type TaskStatus } from '../store';
import { motion } from 'motion/react';
import { Calendar, Filter, Plus, CalendarClock, MoreHorizontal, UserCircle, Flag } from 'lucide-react';
import { cn } from '../lib/utils';

const columns: { id: TaskStatus; label: string }[] = [
  { id: 'backlog', label: 'Backlog' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'Review' },
  { id: 'done', label: 'Done' }
];

export function ProjectsWorkspace() {
  const { tasks, projects, members, moveTask } = useStore();
  const activeProject = projects[0];

  const getAssignee = (id: string) => members.find(m => m.id === id);

  return (
    <div className="flex-1 p-6 lg:p-8 overflow-y-auto w-full h-[100vh] flex flex-col">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-white">{activeProject.name}</h1>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              On Track
            </span>
          </div>
          <p className="text-sm text-gray-400">Manage tasks, timelines, and resources.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg text-sm font-medium transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#6366F1] hover:bg-[#A855F7] text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-500/25">
            <Plus className="w-4 h-4" />
            New Task
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-white/5 mb-6 px-2">
        {['Overview', 'Tasks', 'Timeline', 'Resources', 'Risks'].map((tab, i) => (
          <button 
            key={tab}
            className={cn(
              "pb-3 text-sm font-medium border-b-2 transition-colors",
              i === 1 ? "border-[#6366F1] text-[#6366F1]" : "border-transparent text-gray-400 hover:text-white"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Kanban Board Container */}
      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {columns.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id);
          
          return (
            <div key={col.id} className="min-w-[300px] w-[300px] flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-sm text-gray-300 flex items-center gap-2">
                  {col.label}
                  <span className="bg-white/5 border border-white/10 text-gray-400 text-xs px-2 py-0.5 rounded-full">{colTasks.length}</span>
                </h3>
                <button className="text-gray-500 hover:text-white"><Plus className="w-4 h-4" /></button>
              </div>

              <div className="flex-1 space-y-3">
                {colTasks.map(task => {
                  const assignee = getAssignee(task.assignee);
                  
                  return (
                    <motion.div
                      layoutId={task.id}
                      key={task.id}
                      className="glass glass-hover rounded-xl p-4 cursor-grab active:cursor-grabbing border-white/5 relative group"
                    >
                      {/* Priority Tag */}
                      <div className="flex justify-between items-start mb-2">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border",
                          task.priority === 'high' ? "bg-rose-500/10 text-rose-400 border-rose-500/20" :
                          task.priority === 'medium' ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                          "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                        )}>
                          {task.priority}
                        </span>
                        <button className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>

                      <h4 className="text-sm font-medium text-white mb-4">{task.title}</h4>

                      <div className="flex justify-between items-end mt-auto">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <CalendarClock className="w-3.5 h-3.5" />
                          <span>{new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric'})}</span>
                        </div>
                        {assignee ? (
                          <img src={assignee.avatar} className="w-6 h-6 rounded-full border border-white/10" alt={assignee.name} title={assignee.name} />
                        ) : (
                          <UserCircle className="w-6 h-6 text-gray-600" />
                        )}
                      </div>

                      {/* Mock quick move actions acting as basic DND mechanics */}
                      <div className="absolute top-0 right-[-40px] hidden group-hover:flex flex-col gap-1 z-10 opacity-0 group-hover:opacity-100 transition-all">
                         {columns.filter(c => c.id !== col.id).map(c => (
                           <button 
                            key={c.id}
                            onClick={() => moveTask(task.id, c.id)}
                            className="bg-white/5 border border-white/10 p-1.5 rounded text-xs text-gray-400 hover:text-white"
                            title={`Move to ${c.label}`}
                           >
                              {c.label.charAt(0)}
                           </button>
                         ))}
                      </div>
                    </motion.div>
                  )
                })}

                {colTasks.length === 0 && (
                  <div className="h-24 border-2 border-dashed border-white/5 rounded-xl flex items-center justify-center text-gray-600 text-sm">
                    Drop tasks here
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}
