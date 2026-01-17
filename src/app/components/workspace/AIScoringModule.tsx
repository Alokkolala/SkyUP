import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Target, 
  Cpu, 
  Users, 
  BarChart3, 
  Zap, 
  TrendingUp, 
  AlertCircle, 
  ChevronRight,
  RefreshCw,
  Award,
  CircleDot,
  Brain
} from "lucide-react";
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { useLanguage } from "@/app/context/LangContext";
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { toast } from "sonner";

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-1a93d248`;

// --- HUD COMPONENTS ---

const HUDPanel = ({ children, title, className = "" }: { children: React.ReactNode, title?: string, className?: string }) => (
  <div className={`bg-white border border-slate-200 relative overflow-hidden flex flex-col ${className}`}>
    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-slate-900 z-10" />
    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-slate-900 z-10" />
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-slate-900 z-10" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-slate-900 z-10" />
    
    {title && (
       <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center justify-between shrink-0">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">{title}</span>
          <div className="flex gap-1">
             <div className="w-1 h-1 bg-slate-300 rounded-full" />
             <div className="w-1 h-1 bg-slate-300 rounded-full" />
          </div>
       </div>
    )}
    <div className="relative z-0 flex-1 flex flex-col min-h-0">
        {children}
    </div>
  </div>
);

// --- CIRCULAR SCORE ---

const CircularScore = ({ score }: { score: number }) => {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-64 h-64">
      <svg className="w-full h-full -rotate-90 transform">
        {/* Background Circle */}
        <circle
          cx="128"
          cy="128"
          r={radius}
          stroke="#1e293b"
          strokeWidth="2"
          strokeOpacity="0.2"
          fill="transparent"
        />
        {/* Progress Circle */}
        <motion.circle
          cx="128"
          cy="128"
          r={radius}
          stroke="#2563eb"
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="butt"
        />
        {/* Inner Decorative Circle */}
        <circle
          cx="128"
          cy="128"
          r={radius - 10}
          stroke="#1e293b"
          strokeWidth="1"
          strokeOpacity="0.1"
          strokeDasharray="4 4"
          fill="transparent"
        />
      </svg>
      
      <div className="absolute flex flex-col items-center justify-center text-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          key={score}
          className="text-6xl font-black text-slate-900 tracking-tighter"
        >
          {score}
        </motion.span>
        <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mt-2">Index Score</span>
      </div>
      
      {/* HUD Decorations */}
      <div className="absolute inset-0 border border-slate-200 rounded-full animate-[spin_30s_linear_infinite] pointer-events-none opacity-30 border-dashed" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-blue-600" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-blue-600" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-0.5 bg-blue-600" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-0.5 bg-blue-600" />
    </div>
  );
};

// --- METRIC ROW ---

const ScoreMetric = ({ label, score, icon: Icon }: { label: string, score: number, icon: any }) => (
  <div className="bg-white border border-slate-200 p-5 relative group overflow-hidden">
    <div className="flex items-center justify-between mb-4 relative z-10">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-900 text-white">
          <Icon size={16} />
        </div>
        <span className="text-xs font-black uppercase tracking-widest text-slate-900">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
         <span className="text-2xl font-black text-blue-600 font-mono">{score}</span>
         <span className="text-[10px] text-slate-400 font-bold uppercase">/100</span>
      </div>
    </div>
    
    <div className="h-2 bg-slate-100 w-full relative z-10 overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]"
      />
      {/* Stripes */}
      <div className="absolute inset-0 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAIklEQVQIW2NkQAKrVq36zwjjgzhhYWGMYAEYB8RmROaABADeOQ8CXl/xfgAAAABJRU5ErkJggg==')] opacity-20" />
    </div>
    
    {/* Background Accent */}
    <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
      <Icon size={80} />
    </div>
  </div>
);

// --- MAIN MODULE ---

interface AIScoringModuleProps {
  externalScores?: {
    technical: number;
    business: number;
    packaging: number;
    team: number;
  };
  onScoresUpdate?: (scores: any) => void;
}

export const AIScoringModule = ({ externalScores, onScoresUpdate }: AIScoringModuleProps) => {
  const { t } = useLanguage();
  const [isCalculating, setIsCalculating] = useState(false);
  const [internalScores, setInternalScores] = useState({
    technical: 84,
    business: 72,
    packaging: 91,
    team: 68
  });

  useEffect(() => {
     if (!externalScores) {
        const loadScores = async () => {
           try {
              const res = await fetch(`${SERVER_URL}/scoring/state`, {
                 headers: { 'Authorization': `Bearer ${publicAnonKey}` }
              });
              if (res.ok) {
                 const data = await res.json();
                 if (data.technical) setInternalScores(data);
              }
           } catch(e) {
              console.error("Failed to load scores", e);
           }
        };
        loadScores();
     }
  }, [externalScores]);

  const scores = externalScores || internalScores;
  const totalScore = Math.round((scores.technical + scores.business + scores.packaging + scores.team) / 4);

  const radarData = [
    { subject: t("workspace.scoring.technical"), A: scores.technical, fullMark: 100 },
    { subject: t("workspace.scoring.business"), A: scores.business, fullMark: 100 },
    { subject: t("workspace.scoring.packaging"), A: scores.packaging, fullMark: 100 },
    { subject: t("workspace.scoring.team"), A: scores.team, fullMark: 100 },
  ];

  const handleRecalculate = async () => {
    setIsCalculating(true);
    
    // Simulate AI Calculation
    setTimeout(async () => {
      const newScores = {
        technical: Math.floor(Math.random() * 20) + 75,
        business: Math.floor(Math.random() * 30) + 60,
        packaging: Math.floor(Math.random() * 15) + 80,
        team: Math.floor(Math.random() * 40) + 50
      };

      // Update parent if possible, otherwise local
      if (onScoresUpdate) {
        onScoresUpdate(newScores);
      } else {
        setInternalScores(newScores);
      }
      
      // Persist
      await fetch(`${SERVER_URL}/scoring/save`, {
         method: 'POST',
         headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
         },
         body: JSON.stringify(newScores)
      });
      
      toast.success("AI Analysis Updated", { description: "New telemetry integrated." });
      setIsCalculating(false);
    }, 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-slate-900 p-12 text-white relative overflow-hidden border-b-4 border-blue-600 shadow-xl">
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`, backgroundSize: '32px 32px' }} 
        />
        
        <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left max-w-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-600 p-2.5 shadow-[0_0_15px_rgba(37,99,235,0.5)]">
              <Brain size={24} className="text-white" />
            </div>
            <h2 className="text-4xl font-black uppercase tracking-tighter italic">Venture Intelligence</h2>
          </div>
          <p className="text-blue-200 font-mono text-xs uppercase tracking-[0.1em] leading-relaxed mb-8 border-l-2 border-blue-600 pl-4">
            {t("workspace.scoring.desc")}
          </p>
          <button 
            onClick={handleRecalculate}
            disabled={isCalculating}
            className="flex items-center gap-3 bg-white text-slate-900 px-8 py-4 text-[11px] font-black uppercase tracking-[0.2em] hover:bg-blue-600 hover:text-white transition-all group disabled:opacity-50 disabled:cursor-not-allowed shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]"
          >
            {isCalculating ? <RefreshCw className="animate-spin" size={16} /> : <RefreshCw size={16} className="group-hover:rotate-180 transition-transform duration-500" />}
            {isCalculating ? "Processing..." : t("workspace.scoring.recalc")}
          </button>
        </div>

        <div className="relative z-10">
          <CircularScore score={totalScore} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT: AXIS BREAKDOWN */}
        <div className="lg:col-span-7 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ScoreMetric label={t("workspace.scoring.technical")} score={scores.technical} icon={Cpu} />
            <ScoreMetric label={t("workspace.scoring.business")} score={scores.business} icon={Target} />
            <ScoreMetric label={t("workspace.scoring.packaging")} score={scores.packaging} icon={ShieldCheck} />
            <ScoreMetric label={t("workspace.scoring.team")} score={scores.team} icon={Users} />
          </div>

          {/* AI INSIGHTS BOX */}
          <HUDPanel title="Tactical Advisory Protocol">
            <div className="p-8">
              <div className="flex items-center gap-2 mb-6 text-blue-600">
                 <Zap size={18} className="animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest">Live Recommendations</span>
              </div>
              
              <div className="space-y-4">
                {[
                  { type: 'TECH', text: t("workspace.scoring.rec_tech"), icon: Cpu, priority: 'HIGH' },
                  { type: 'BIZ', text: t("workspace.scoring.rec_biz"), icon: TrendingUp, priority: 'MED' },
                  { type: 'STRAT', text: t("workspace.scoring.rec_pack"), icon: CircleDot, priority: 'LOW' }
                ].map((rec, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + (idx * 0.1) }}
                    className="flex gap-4 p-5 bg-slate-50 border border-slate-100 hover:border-blue-500 hover:bg-white transition-all group cursor-default"
                  >
                    <div className="mt-1">
                      <div className="p-2 bg-white border border-slate-200 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <rec.icon size={16} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                         <div className="text-[10px] font-black text-slate-900 uppercase">{rec.type} OPTIMIZATION</div>
                         <div className={`text-[9px] font-mono px-1.5 py-0.5 border ${rec.priority === 'HIGH' ? 'bg-red-50 text-red-600 border-red-200' : rec.priority === 'MED' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200'}`}>
                            PRIORITY: {rec.priority}
                         </div>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium max-w-lg">{rec.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </HUDPanel>
        </div>

        {/* RIGHT: RADAR VISUALIZATION */}
        <div className="lg:col-span-5 flex flex-col h-full">
          <HUDPanel title="Multidimensional Analysis" className="h-full min-h-[500px]">
             <div className="p-6 h-full flex flex-col relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-20 pointer-events-none" />
                
                <div className="flex-1 flex items-center justify-center relative z-10">
                   <ResponsiveContainer width="100%" height="100%">
                     <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                       <PolarGrid stroke="#cbd5e1" strokeWidth={1} />
                       <PolarAngleAxis 
                         dataKey="subject" 
                         tick={{ fill: '#0f172a', fontSize: 10, fontWeight: 900, textTransform: 'uppercase', fontFamily: 'monospace' }} 
                       />
                       <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                       <Radar
                         name="Project"
                         dataKey="A"
                         stroke="#2563eb"
                         strokeWidth={3}
                         fill="#3b82f6"
                         fillOpacity={0.3}
                       />
                     </RadarChart>
                   </ResponsiveContainer>
                   
                   {/* Radar Overlay Graphics */}
                   <div className="absolute inset-0 pointer-events-none border-[20px] border-slate-50/50 rounded-full scale-[0.8]" />
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 gap-6 relative z-10">
                  <div className="bg-emerald-50 p-3 border border-emerald-100">
                    <span className="text-[9px] font-black text-emerald-800 uppercase block mb-1">Growth Trajectory</span>
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                      <TrendingUp size={12} /> Positive Trend
                    </span>
                  </div>
                  <div className="bg-amber-50 p-3 border border-amber-100">
                    <span className="text-[9px] font-black text-amber-800 uppercase block mb-1">Risk Assessment</span>
                    <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                      <AlertCircle size={12} /> Moderate Exposure
                    </span>
                  </div>
                </div>
             </div>
          </HUDPanel>
        </div>
      </div>
    </div>
  );
};
