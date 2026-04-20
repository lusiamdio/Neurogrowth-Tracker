import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  Briefcase, 
  Megaphone, 
  Headset, 
  Cpu,
  CheckCheck,
  Play,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';

const agents = [
  { id: 'sales', label: 'Sales Agent', icon: Briefcase, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  { id: 'marketing', label: 'Marketing Agent', icon: Megaphone, color: 'text-pink-400', bg: 'bg-pink-500/10', border: 'border-pink-500/20' },
  { id: 'support', label: 'Support Agent', icon: Headset, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
  { id: 'operations', label: 'Operations Agent', icon: Cpu, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
];

export function AIAssistantWorkspace() {
  const [activeAgent, setActiveAgent] = useState('operations');
  const [input, setInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'ai', agent: 'operations', text: 'Operations Agent initialized. Standing by to optimize internal processes and resolve pipeline bottlenecks.' }
  ]);
  const [actionPanelOpen, setActionPanelOpen] = useState(false);
  const [actionData, setActionData] = useState<any>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    setChatHistory([...chatHistory, { role: 'user', agent: activeAgent, text: input }]);
    setInput('');
    
    setTimeout(() => {
      let responseText = '';
      let mockPayload: any = {};

      if (activeAgent === 'sales') {
        responseText = 'I have analyzed the current CRM pipeline. 3 Enterprise accounts lack engagement. I drafted outreach and calculated win probabilities based on previous successful closes.';
        mockPayload = {
           issue: 'Low Engagement on Enterprise Deals',
           desc: 'Stark Industries, Wayne Enterprises, Globex.',
           actions: ['Auto-draft hyper-personalized emails via LLM.', 'Schedule Round-Robin follow-up calls.', 'Adjust Forecast probability -12%.'],
           actionColor: 'emerald'
        };
      } else if (activeAgent === 'marketing') {
        responseText = 'I reviewed the latest Q3 Webinar campaign. B2B conversion drop-off is occurring at step 2. I have proposed an A/B test parameter shift for the landing page.';
        mockPayload = {
           issue: 'Funnel Conversion Drop (Step 2)',
           desc: 'Landing Page bounce rate increased by 22%.',
           actions: ['Deploy Variant B Landing Page.', 'Pause underperforming Ad Sets (LinkedIn).', 'Increase targeting on CTO demographic.'],
           actionColor: 'pink'
        };
      } else if (activeAgent === 'support') {
        responseText = 'I have grouped the latest 45 incoming tickets. 80% correlate to an undocumented API rate limit error. I drafted a global knowledge base article and a macro response.';
        mockPayload = {
           issue: 'Mass Ticket Influx (API Rate Limit)',
           desc: '45 tickets opened in the last 2 hours.',
           actions: ['Publish KB Article (Draft ready).', 'Deploy Auto-Responder Macro.', 'Alert Dev Ops channel via Slack.'],
           actionColor: 'blue'
        };
      } else {
        responseText = 'I identified a severe capacity bottleneck. Backend Engineering is running at 130%. Task completion velocity will drop next week causing a cascade failure.';
        mockPayload = {
           issue: 'Backend Capacity Critical (130%)',
           desc: 'Overload tracking in Auth API Integration.',
           actions: ['Reassign "OAuth Connectors" to Jordan Smith.', 'Extend Milestone deadline by 3 days.', 'Trigger Capacity Alert in Digital Twin.'],
           actionColor: 'indigo'
        };
      }

      setChatHistory(prev => [...prev, { 
        role: 'ai', 
        agent: activeAgent,
        text: responseText
      }]);
      setActionData(mockPayload);
      setActionPanelOpen(true);
    }, 1500);
  };

  const handleAgentSwitch = (agentId: string) => {
    setActiveAgent(agentId);
    setActionPanelOpen(false);
    const agentConfig = agents.find(a => a.id === agentId);
    setChatHistory([{ role: 'ai', agent: agentId, text: `${agentConfig?.label} initialized. Formulating LLM logic parameters based on current workspace context.` }]);
  };

  const activeAgentConfig = agents.find(a => a.id === activeAgent)!;

  return (
    <div className="flex-1 w-full h-[100vh] flex flex-col overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden transition-colors duration-1000 z-0">
        <div className={cn("absolute top-1/4 left-1/4 w-[500px] h-[500px] blur-[120px] rounded-full opacity-20 transition-colors duration-1000", activeAgentConfig.bg.replace('/10', '/50'))} />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-black/50 blur-[100px] rounded-full" />
      </div>

      <header className="px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 z-20 bg-[#050505]/80 backdrop-blur">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", activeAgentConfig.bg, activeAgentConfig.color)}>
              <activeAgentConfig.icon className="w-4 h-4" />
            </div>
            Intelligent Agent Swarm
          </h1>
          <p className="text-sm text-gray-400 mt-1">Specialized LLM-powered Autonomous Agents</p>
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 rounded-lg p-1 flex">
          {agents.map(agent => (
            <button
              key={agent.id}
              onClick={() => handleAgentSwitch(agent.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-all",
                activeAgent === agent.id 
                  ? "bg-[#1A1A1A] text-white shadow-sm border border-white/5" 
                  : "text-gray-500 hover:text-gray-300 hover:bg-white/5 border border-transparent"
              )}
            >
              <agent.icon className={cn("w-3.5 h-3.5", activeAgent === agent.id ? agent.color : "text-gray-500")} />
              <span className="hidden sm:inline">{agent.label}</span>
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden z-10 relative">
        <div className={cn(
          "flex-1 flex flex-col h-full bg-transparent transition-all duration-300",
          actionPanelOpen ? "lg:border-r lg:border-white/5" : ""
        )}>
          
          <div className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-6 custom-scrollbar pb-10">
            {chatHistory.map((msg, i) => {
              const msgAgentConfig = agents.find(a => a.id === msg.agent) || activeAgentConfig;
              return (
                <div key={i} className={`flex gap-4 max-w-3xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border shadow-lg",
                    msg.role === 'ai' ? cn(msgAgentConfig.bg, msgAgentConfig.border, msgAgentConfig.color) : "bg-white/5 border-white/10"
                  )}>
                    {msg.role === 'ai' ? <msgAgentConfig.icon className="w-5 h-5" /> : <img src="https://i.pravatar.cc/150?u=admin" className="rounded-full" />}
                  </div>
                  <div className={cn(
                    "px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-lg",
                    msg.role === 'user' 
                      ? "bg-white/10 text-white rounded-tr-sm border border-white/10 backdrop-blur-md bg-opacity-70" 
                      : "bg-[#0A0A0A] border border-white/5 rounded-tl-sm text-gray-200 shadow-xl"
                  )}>
                    {msg.role === 'ai' && i !== 0 && (
                       <span className={cn("flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider mb-2 opacity-80", msgAgentConfig.color)}>
                         <Zap className="w-3 h-3" /> LLM Reasoning Completed
                       </span>
                    )}
                    {msg.text}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-6 lg:p-8 pt-0 bg-transparent z-20">
            <div className="relative max-w-4xl mx-auto drop-shadow-2xl">
              <textarea 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                placeholder={`Prompt the ${activeAgentConfig.label}...`}
                className="w-full bg-[#0A0A0A]/90 backdrop-blur-xl border border-white/10 rounded-2xl pl-5 pr-14 py-4 text-sm text-white focus:outline-none focus:border-white/30 resize-none min-h-[60px] custom-scrollbar shadow-inner"
                rows={1}
              />
              <button 
                onClick={handleSend}
                className={cn(
                  "absolute right-3 bottom-3 w-10 h-10 rounded-xl flex items-center justify-center transition-colors disabled:opacity-50 shadow-lg",
                  activeAgent === 'sales' ? "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20" :
                  activeAgent === 'marketing' ? "bg-pink-600 hover:bg-pink-500 shadow-pink-500/20" :
                  activeAgent === 'support' ? "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20" :
                  "bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20"
                )}
                disabled={!input.trim()}
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
            <div className="text-center mt-3 drop-shadow-lg">
              <p className="text-[10px] text-gray-500 font-medium">Model: NeuroGrowth Core v4.0. Reasoning algorithms connected directly to Data Graph.</p>
            </div>
          </div>
        </div>

        {actionPanelOpen && actionData && (
          <div className="w-full lg:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-xl h-full border-l border-white/5 overflow-y-auto hidden lg:flex flex-col p-6 shadow-2xl shrink-0 z-20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-semibold tracking-wider text-gray-400 uppercase flex items-center gap-2">
                <Cpu className="w-4 h-4" /> Agent Execution Core
              </h3>
              <button onClick={() => setActionPanelOpen(false)} className="text-gray-500 hover:text-white">✕</button>
            </div>

            <div className="flex-1 space-y-4">
              <div className={cn("p-4 rounded-xl border bg-opacity-10", 
                 actionData.actionColor === 'emerald' ? "border-emerald-500/30 bg-emerald-500" :
                 actionData.actionColor === 'pink' ? "border-pink-500/30 bg-pink-500" :
                 actionData.actionColor === 'blue' ? "border-blue-500/30 bg-blue-500" :
                 "border-indigo-500/30 bg-indigo-500"
              )}>
                <h4 className={cn("text-sm font-semibold mb-1",
                   actionData.actionColor === 'emerald' ? "text-emerald-400" :
                   actionData.actionColor === 'pink' ? "text-pink-400" :
                   actionData.actionColor === 'blue' ? "text-blue-400" :
                   "text-indigo-400"
                )}>
                  {actionData.issue}
                </h4>
                <p className="text-white/70 text-xs leading-relaxed">{actionData.desc}</p>
              </div>

              <div className="p-5 rounded-xl border border-white/10 bg-[#050505] shadow-inner">
                <h4 className="text-white text-sm font-semibold mb-4 flex items-center gap-2">
                  <Play className="w-4 h-4 text-white" />
                  Proposed Sub-Routines
                </h4>
                
                <div className="space-y-3 mb-6">
                  {actionData.actions.map((action: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-gray-300 bg-white/5 p-3 rounded-lg border border-white/5">
                      <CheckCheck className={cn("w-4 h-4 mt-0.5 shrink-0", 
                        actionData.actionColor === 'emerald' ? "text-emerald-400" :
                        actionData.actionColor === 'pink' ? "text-pink-400" :
                        actionData.actionColor === 'blue' ? "text-blue-400" :
                        "text-indigo-400"
                      )} />
                      <div className="leading-relaxed">{action}</div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button className={cn(
                    "flex-1 py-3 text-white text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg",
                    actionData.actionColor === 'emerald' ? "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20" :
                    actionData.actionColor === 'pink' ? "bg-pink-600 hover:bg-pink-500 shadow-pink-500/20" :
                    actionData.actionColor === 'blue' ? "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20" :
                    "bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/20"
                  )}>
                    <Zap className="w-4 h-4" /> Fast Execute
                  </button>
                  <button className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg transition-colors">
                    Modify
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
