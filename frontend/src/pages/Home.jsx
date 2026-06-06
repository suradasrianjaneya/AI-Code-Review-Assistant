import { useNavigate } from "react-router-dom";
import { Code, ArrowRight, Shield, Zap, Terminal } from "lucide-react";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0B0F19] grid-bg text-slate-100 flex flex-col justify-center items-center p-6 relative overflow-hidden font-sans">
      {/* Ambient background glows */}
      <div className="absolute top-[10%] left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[150px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[10%] right-[10%] w-[50%] h-[50%] rounded-full bg-purple-950/15 blur-[150px] pointer-events-none animate-pulse-slow"></div>

      <div className="w-full max-w-2xl text-center space-y-8 relative z-10">
        
        {/* Animated Brand Emblem */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-indigo-500/25 mb-4 hover:scale-[1.05] transition-all duration-300">
            <Code className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400 bg-clip-text text-transparent uppercase">
            AI Code Assistant
          </h1>
          <p className="text-xs text-slate-400 font-mono tracking-widest uppercase mt-1">
            Ast Cognitive Evaluation Suite
          </p>
        </div>

        {/* Feature Sub-Text */}
        <div className="space-y-3">
          <p className="text-md md:text-lg text-slate-300 max-w-lg mx-auto font-light leading-relaxed">
            Elevate your code quality with real-time abstract syntax tree analysis, security vulnerability scanning, and AI optimizations.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => navigate("/login")}
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer hover:from-indigo-600 hover:to-purple-700"
          >
            Sign In to Console
            <ArrowRight className="w-4 h-4" />
          </button>

          <button 
            onClick={() => navigate("/signup")}
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-slate-300 hover:text-white glass-panel rounded-xl hover:bg-slate-800/40 hover:border-slate-700 transition-all duration-200 cursor-pointer"
          >
            Create Account
          </button>
        </div>

        {/* Technical Highlights Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-12 border-t border-slate-900/60 max-w-xl mx-auto text-left">
          <div className="p-4 bg-slate-950/20 border border-slate-900 rounded-xl">
            <Terminal className="w-5 h-5 text-indigo-400 mb-2" />
            <h4 className="text-xs font-semibold text-slate-200">Semantic Engine</h4>
            <p className="text-[10px] text-slate-500 mt-1">Understands code grammar and constructs across multiple target runtimes.</p>
          </div>
          
          <div className="p-4 bg-slate-950/20 border border-slate-900 rounded-xl">
            <Shield className="w-5 h-5 text-amber-400 mb-2" />
            <h4 className="text-xs font-semibold text-slate-200">Security Audit</h4>
            <p className="text-[10px] text-slate-500 mt-1">Cross-references pattern lists against common API vulnerability vectors.</p>
          </div>

          <div className="p-4 bg-slate-950/20 border border-slate-900 rounded-xl">
            <Zap className="w-5 h-5 text-purple-400 mb-2" />
            <h4 className="text-xs font-semibold text-slate-200">Auto Refactor</h4>
            <p className="text-[10px] text-slate-500 mt-1">Applies instant refactoring to source blocks inside the workspace.</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;