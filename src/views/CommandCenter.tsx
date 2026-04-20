import { motion } from 'motion/react';
import { Mic, Waves, Search, ShieldCheck, Play, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export function CommandCenter() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [actionLoaded, setActionLoaded] = useState(false);

  useEffect(() => {
    if (listening) {
      let currentText = '';
      const fullText = 'Create a new release plan for the Fintech App incorporating the Q3 roadmap features.';
      let charIndex = 0;
      
      const interval = setInterval(() => {
        if (charIndex < fullText.length) {
          currentText += fullText[charIndex];
          setTranscript(currentText);
          charIndex++;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setListening(false);
            setActionLoaded(true);
          }, 500);
        }
      }, 50);
      
      return () => clearInterval(interval);
    }
  }, [listening]);

  return (
    <div className="flex-1 p-6 lg:p-12 overflow-hidden w-full h-[100vh] flex flex-col items-center justify-center relative bg-[#020202]">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[120px]"></div>
         {listening && (
           <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1.2 }}
             transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px]"
           />
         )}
      </div>

      <div className="relative z-10 w-full max-w-3xl flex flex-col items-center">
        
        {/* Main Mic Button */}
        <button 
          onClick={() => {
            setListening(!listening);
            if(actionLoaded) {
              setActionLoaded(false);
              setTranscript('');
            }
          }}
          className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 relative group ${listening ? 'bg-rose-500/20 border-rose-500 shadow-[0_0_50px_rgba(244,63,94,0.3)]' : 'bg-white/5 border-white/10 hover:bg-white/10 border'}`}
        >
          {listening && (
            <div className="absolute inset-[-20px] border border-rose-500/30 rounded-full animate-ping"></div>
          )}
          <Mic className={`w-12 h-12 transition-colors ${listening ? 'text-rose-400' : 'text-gray-400 group-hover:text-white'}`} />
        </button>

        <p className="mt-8 text-sm font-medium tracking-[0.2em] uppercase text-gray-500">
          {listening ? 'Listening...' : 'Tap to command OS'}
        </p>

        {/* Transcript Area */}
        <div className="mt-12 h-24 flex items-center justify-center text-center px-4 w-full">
          <p className="text-2xl lg:text-3xl font-light text-white leading-relaxed">
            {transcript || (
              <span className="text-gray-600">"Show me high-risk projects..."</span>
            )}
            {listening && <span className="inline-block w-3 h-8 bg-rose-500 ml-2 animate-pulse align-middle"></span>}
          </p>
        </div>

        {/* Action Panel that slides up */}
        {actionLoaded && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 w-full max-w-2xl bg-black/40 backdrop-blur-xl border border-indigo-500/20 rounded-2xl p-6 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg">
                <Play className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">Action Generated</h3>
                <p className="text-gray-400 text-xs">Intent detected: Automated Release Planning</p>
              </div>
            </div>

            <div className="space-y-3 mb-6 bg-white/5 border border-white/5 rounded-xl p-4">
               <div className="flex items-center justify-between text-sm text-gray-300 relative pl-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:bg-emerald-500 before:rounded-full">
                 <span>Draft Phase: Fintech v2.0 Release</span>
                 <span className="text-gray-500">Includes 4 features</span>
               </div>
               <div className="flex items-center justify-between text-sm text-gray-300 relative pl-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:bg-emerald-500 before:rounded-full">
                 <span>Cross-check dependencies</span>
                 <span className="text-emerald-400 text-xs">Clear</span>
               </div>
               <div className="flex items-center justify-between text-sm text-gray-300 relative pl-4 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:bg-rose-500 before:rounded-full">
                 <span>Risk Analysis</span>
                 <span className="text-rose-400 text-xs font-bold">1 Alert</span>
               </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button className="flex-1 py-3 bg-[#6366F1] hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all shadow-[0_0_15px_rgba(99,102,241,0.2)] flex items-center justify-center gap-2">
                Execute Plan 
                <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => {
                  setActionLoaded(false);
                  setTranscript('');
                }}
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-gray-300 font-medium rounded-xl transition-colors border border-white/10"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
