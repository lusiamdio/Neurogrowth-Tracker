import { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Mail, Phone, Hash, Search, Zap, CheckCircle2, ChevronRight, Share, MoreHorizontal } from 'lucide-react';

export function CommunicationHub() {
  const [activeThread, setActiveThread] = useState(1);

  const threads = [
    { id: 1, name: 'Acme Corp Deal', contact: 'Sarah Jenkins', type: 'email', time: '10m ago', unread: true, snippet: 'Can we schedule a call to review the enterprise SLA?' },
    { id: 2, name: 'Support Escalation', contact: 'Mike Ross', type: 'whatsapp', time: '1h ago', unread: false, snippet: 'The new dashboard is loading slowly.' },
    { id: 3, name: 'Q3 Partnership', contact: 'David Kim', type: 'sms', time: 'Yesterday', unread: false, snippet: 'Sounds good, let\'s proceed.' },
    { id: 4, name: 'Onboarding Help', contact: 'Elena Gilbert', type: 'email', time: '2d ago', unread: false, snippet: 'I need instructions for the API integration.' },
  ];

  return (
    <div className="flex-1 w-full h-[100vh] flex flex-col pt-6 overflow-hidden bg-[#050505]">
      <header className="px-6 lg:px-8 mb-6 shrink-0">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
            <MessageSquare className="w-5 h-5" />
          </div>
          Omnichannel Communication
        </h1>
        <p className="text-sm text-gray-400 mt-1">Unified inbox covering Email, SMS, WhatsApp, and internal logs.</p>
      </header>

      <div className="flex-1 flex overflow-hidden border-t border-white/5 relative z-10">
        {/* Inbox Sidebar */}
        <div className="w-80 border-r border-white/5 bg-[#080808] flex flex-col h-full shrink-0">
          <div className="p-4 border-b border-white/5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input type="text" placeholder="Search conversations..." className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors" />
            </div>
            <div className="flex gap-2 mt-4 overflow-x-auto custom-scrollbar pb-1">
              {['All', 'Unread', 'Email', 'WhatsApp', 'SMS'].map(filter => (
                <button key={filter} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 bg-white/5 rounded text-gray-400 hover:text-white shrink-0">
                  {filter}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {threads.map(thread => (
              <button 
                key={thread.id}
                onClick={() => setActiveThread(thread.id)}
                className={`w-full text-left p-4 border-b border-white/5 transition-colors ${activeThread === thread.id ? 'bg-blue-500/10 border-l-2 border-l-blue-500' : 'hover:bg-white/5 border-l-2 border-l-transparent'}`}
              >
                <div className="flex justify-between items-start mb-1">
                   <h4 className={`text-sm tracking-tight ${thread.unread ? 'text-white font-bold' : 'text-gray-300 font-medium'}`}>{thread.contact}</h4>
                   <span className="text-[10px] text-gray-500">{thread.time}</span>
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                   {thread.type === 'email' && <Mail className="w-3 h-3 text-gray-400" />}
                   {thread.type === 'whatsapp' && <MessageSquare className="w-3 h-3 text-emerald-400" />}
                   {thread.type === 'sms' && <Phone className="w-3 h-3 text-emerald-400" />}
                   <span className="text-xs text-gray-400">{thread.name}</span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-1">{thread.snippet}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Main Conversation Window */}
        <div className="flex-1 flex flex-col h-full bg-[#050505]">
           <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 shrink-0 bg-[#080808]">
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-900 to-indigo-900 flex items-center justify-center font-bold text-xs text-white">SJ</div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Sarah Jenkins</h3>
                  <p className="text-[10px] text-gray-400">sarah@acmecorp.com</p>
                </div>
             </div>
             <div className="flex items-center gap-2">
               <button className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"><Share className="w-4 h-4" /></button>
               <button className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"><MoreHorizontal className="w-4 h-4" /></button>
             </div>
           </div>

           <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed" style={{ backgroundBlendMode: 'overlay', backgroundColor: 'rgba(5,5,5,0.98)'}}>
             
             <div className="flex justify-center">
               <span className="text-[10px] text-gray-600 font-medium uppercase tracking-wider bg-[#0A0A0A] px-3 py-1 rounded-full border border-white/5">Yesterday</span>
             </div>

             {/* Sent Message */}
             <div className="flex flex-col items-end gap-1">
               <div className="bg-blue-600 text-white p-4 rounded-2xl rounded-tr-sm max-w-xl text-sm leading-relaxed shadow-md">
                 Hi Sarah, just following up on the demo we had on Tuesday. Did you have any further questions about the Master SLA agreement I sent over?
               </div>
               <span className="text-[10px] text-gray-500 mr-1 flex items-center gap-1">Read 10:42 AM <CheckCircle2 className="w-3 h-3 text-blue-400"/></span>
             </div>

             {/* Received Message */}
             <div className="flex flex-col items-start gap-1">
               <div className="glass text-gray-200 p-4 rounded-2xl rounded-tl-sm max-w-xl text-sm leading-relaxed border border-white/10 shadow-md">
                 Hey Alex, thanks for following up. We are very interested. Can we schedule a quick 15-minute call tomorrow to review the enterprise SLA one last time before I send it to legal?
               </div>
               <span className="text-[10px] text-gray-500 ml-1">Received 10:55 AM via Email</span>
             </div>

           </div>

           {/* Input Area */}
           <div className="p-4 bg-[#080808] border-t border-white/5 shrink-0">
             <div className="bg-white/5 border border-white/10 rounded-xl p-2 focus-within:border-blue-500/50 transition-colors">
               <textarea 
                 rows={3} 
                 placeholder="Reply to Sarah..." 
                 className="w-full bg-transparent text-sm text-white resize-none focus:outline-none p-2 custom-scrollbar"
                 defaultValue="Absolutely Sarah, I have availability tomorrow at 10 AM or 2 PM. Let me know what works best for you!"
               />
               <div className="flex justify-between items-center px-2 mt-2">
                 <div className="flex gap-2">
                    <button className="text-gray-500 hover:text-white p-1 rounded hover:bg-white/10"><Hash className="w-4 h-4"/></button>
                 </div>
                 <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg shadow-md transition-colors">
                   Send Email
                 </button>
               </div>
             </div>
           </div>
        </div>

        {/* AI Action Sidebar */}
        <div className="w-72 bg-[#050505] border-l border-white/5 flex flex-col shrink-0 hidden xl:flex">
          <div className="p-4 border-b border-white/5 bg-[#080808]">
             <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm tracking-tight mb-1">
                <Zap className="w-4 h-4" /> AI Context
             </div>
             <p className="text-[10px] text-gray-400">Real-time analysis & auto-suggest</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
             {/* Intent & Sentiment */}
             <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <h5 className="text-[10px] uppercase font-bold text-gray-500 mb-2">Deal Sentiment</h5>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Highly Positive</span>
                  <span className="text-xs bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">94%</span>
                </div>
                <div className="w-full h-1 bg-black/50 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[94%]"></div>
                </div>
             </div>

             {/* Action Extraction */}
             <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl relative">
                <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/20 blur-[20px] rounded-full"></div>
                <h5 className="text-[10px] uppercase font-bold text-indigo-400 mb-3 relative z-10">Detected Action Items</h5>
                <div className="space-y-2 relative z-10">
                   <div className="flex items-start gap-2">
                     <div className="w-4 h-4 rounded border border-indigo-500/50 mt-0.5 flex items-center justify-center bg-indigo-500/20">
                       <CheckCircle2 className="w-3 h-3 text-indigo-400" />
                     </div>
                     <p className="text-xs text-gray-300">Schedule SLA review call with Legal proxy.</p>
                   </div>
                   <button className="mt-2 text-[10px] font-bold text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 px-2 py-1 rounded w-full flex justify-center items-center gap-1 transition-colors">
                     Auto-Draft Calendar Invite
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
