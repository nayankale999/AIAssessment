import Link from "next/link";
import { ArrowRight, Activity, ShieldCheck, PieChart, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 md:p-24 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px] pointer-events-none" />
      
      <div className="w-full max-w-5xl z-10 flex flex-col items-center text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-500 text-sm font-medium mb-4 backdrop-blur-sm">
          <Activity size={16} />
          <span>Enterprise AI Assessment Platform</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400">
          Measure Your <br /> Organizational AI Readiness
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl">
          An agentic system providing deterministic scoring, evidence collection, and boardroom-ready roadmaps spanning strategy, risk, data, and talent.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-12 mb-8 text-left">
          <div className="bento-card">
            <ShieldCheck className="w-8 h-8 text-brand-500 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Deterministic Scoring</h3>
            <p className="text-slate-500 text-sm">Adaptive questioning mapping your capability to a strict 0-100 maturity index.</p>
          </div>
          <div className="bento-card">
            <PieChart className="w-8 h-8 text-brand-500 mb-4" />
            <h3 className="font-semibold text-lg mb-2">8 Domains Analysed</h3>
            <p className="text-slate-500 text-sm">Covering Model Governance, Value Creation, Data Ops, and Process Architecture.</p>
          </div>
          <div className="bento-card">
            <Users className="w-8 h-8 text-brand-500 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Evidence-Backed</h3>
            <p className="text-slate-500 text-sm">Avoid self-report inflation through document parsing and confidence validation.</p>
          </div>
        </div>

        <Link 
          href="/intake"
          className="group relative inline-flex items-center justify-center px-8 py-4 font-medium text-white transition-all bg-brand-600 rounded-full hover:bg-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 overflow-hidden shadow-lg shadow-brand-500/30"
        >
          <span className="relative flex items-center gap-2">
            Start New Assessment <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>
      </div>
    </main>
  );
}
