import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  Filter, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  X, 
  Star, 
  BarChart2, 
  Download, 
  Plus, 
  Target, 
  ShieldCheck, 
  Zap,
  Globe,
  DollarSign,
  Layers,
  FileSpreadsheet,
  Cpu,
  Database,
  Eye,
  Briefcase
} from "lucide-react";
import { useLanguage } from "@/app/context/LangContext";
import { useSky } from "@/app/context/SkyContext";
import { toast } from "sonner";
import { projectId, publicAnonKey } from '/utils/supabase/info';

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

// --- SUB-COMPONENTS ---

const DiscoveryDossier = ({ project, onSwipeLeft, onSwipeRight }: any) => {
  const { t } = useLanguage();
  return (
    <motion.div 
      layout
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ x: 300, opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-lg relative"
    >
      <HUDPanel title={`Subject: ${project.name}`} className="shadow-2xl">
        <div className="p-8">
           <div className="flex justify-between items-start mb-6">
             <div className="bg-blue-600 text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest">
               AI Score: {project.qualityScore}
             </div>
             <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">ID: {project.id.substring(0,6)}</div>
           </div>

           <div className="mb-8 text-center">
             <div className="w-20 h-20 bg-slate-100 mx-auto mb-4 flex items-center justify-center border-2 border-slate-200">
                <Briefcase size={32} className="text-slate-400" />
             </div>
             <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2">{project.category}</div>
             <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-4">{project.name}</h3>
             <p className="text-xs text-slate-600 leading-relaxed font-medium max-w-sm mx-auto">
               {project.description}
             </p>
           </div>

           <div className="grid grid-cols-2 gap-4 mb-8">
             <div className="border border-slate-100 p-3 bg-slate-50/50">
               <div className="text-[9px] font-black text-slate-400 uppercase mb-1">Valuation</div>
               <div className="text-lg font-black text-slate-900 font-mono">${(project.valuation / 1000000).toFixed(1)}M</div>
             </div>
             <div className="border border-slate-100 p-3 bg-slate-50/50">
               <div className="text-[9px] font-black text-slate-400 uppercase mb-1">Stage</div>
               <div className="text-lg font-black text-slate-900 font-mono">{project.stage}</div>
             </div>
           </div>

           <div className="flex gap-4">
             <button 
               onClick={onSwipeLeft}
               className="flex-1 py-4 border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-all flex items-center justify-center gap-2 group"
             >
               <X size={16} className="group-hover:scale-110 transition-transform" />
               <span className="text-[10px] font-black uppercase tracking-widest">Reject</span>
             </button>
             <button 
               onClick={onSwipeRight}
               className="flex-1 py-4 bg-slate-900 text-white hover:bg-blue-600 shadow-md transition-all flex items-center justify-center gap-2 group"
             >
               <Check size={16} className="text-emerald-400 group-hover:text-white group-hover:scale-110 transition-transform" />
               <span className="text-[10px] font-black uppercase tracking-widest">Connect</span>
             </button>
           </div>
        </div>
      </HUDPanel>
    </motion.div>
  );
};

const DeepDiveGrid = ({ projects }: any) => {
  return (
    <HUDPanel title="Multivariate Analysis Grid" className="h-full">
      <div className="flex-1 overflow-auto">
        <table className="w-full text-left font-mono text-xs">
          <thead className="sticky top-0 bg-white z-10 shadow-sm">
            <tr className="border-b border-slate-200">
              <th className="p-4 font-black uppercase tracking-widest text-slate-400 text-[9px]">Project</th>
              <th className="p-4 font-black uppercase tracking-widest text-slate-400 text-[9px]">MRR</th>
              <th className="p-4 font-black uppercase tracking-widest text-slate-400 text-[9px]">Burn</th>
              <th className="p-4 font-black uppercase tracking-widest text-slate-400 text-[9px]">LTV/CAC</th>
              <th className="p-4 font-black uppercase tracking-widest text-slate-400 text-[9px]">Score</th>
              <th className="p-4 font-black uppercase tracking-widest text-slate-400 text-[9px] text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p: any, i: number) => (
              <tr key={p.id} className="border-b border-slate-100 hover:bg-blue-50/30 transition-colors group">
                <td className="p-4">
                  <div className="font-bold text-slate-900 uppercase text-[11px]">{p.name}</div>
                  <div className="text-[9px] text-slate-400">{p.category}</div>
                </td>
                <td className="p-4 font-bold text-slate-700">${(Math.random() * 50 + 10).toFixed(1)}k</td>
                <td className="p-4 font-bold text-red-500">-${(Math.random() * 20 + 5).toFixed(1)}k</td>
                <td className="p-4 font-bold text-emerald-600">{(Math.random() * 3 + 2).toFixed(1)}x</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-1 bg-slate-200 overflow-hidden">
                      <div className="h-full bg-blue-600" style={{ width: `${p.qualityScore}%` }} />
                    </div>
                    <span className="font-black text-blue-600">{p.qualityScore}</span>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <button className="text-slate-400 hover:text-blue-600 transition-colors">
                    <Plus size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </HUDPanel>
  );
};

const RFSChallenge = ({ challenge }: any) => {
  const { t } = useLanguage();
  return (
    <HUDPanel className="hover:border-blue-500 transition-colors group h-full">
      <div className="p-6 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-slate-900 text-white p-2">
            <Target size={18} />
          </div>
          <div className="text-right">
            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{t("investor.rfs.budget")}</div>
            <div className="text-lg font-black text-emerald-600 font-mono">${challenge.budget}</div>
          </div>
        </div>
        
        <h4 className="text-sm font-black uppercase tracking-tight mb-2 group-hover:text-blue-600 transition-colors">{challenge.title}</h4>
        <p className="text-[10px] text-slate-500 font-medium mb-6 leading-relaxed uppercase flex-1">{challenge.description}</p>
        
        <div className="mt-auto space-y-2 pt-4 border-t border-slate-100">
          <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
            <Zap size={10} className="text-amber-500" /> Top Matches
          </div>
          {challenge.matches.map((match: any, i: number) => (
            <div key={i} className="flex items-center justify-between p-2 bg-slate-50 border border-slate-100">
              <span className="text-[9px] font-bold uppercase text-slate-700">{match.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-black text-blue-600 font-mono">{match.score}%</span>
                <div className="w-1 h-2 bg-blue-600" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </HUDPanel>
  );
};

// --- MAIN MODULE ---

export const InvestorSuiteModule = () => {
  const { t } = useLanguage();
  const { projects } = useSky();
  const [activeView, setActiveView] = useState<'discovery' | 'deepdive' | 'rfs'>('discovery');
  const [discoveryIndex, setDiscoveryIndex] = useState(0);

  // Fallback if projects context is empty
  const safeProjects = projects && projects.length > 0 ? projects : [{
     id: 'demo-1',
     name: 'Simulated Venture',
     category: 'AI / Defense',
     description: 'Awaiting network connection to load real ventures...',
     qualityScore: 0,
     valuation: 0,
     stage: 'Unknown'
  }];

  const currentProject = safeProjects[discoveryIndex % safeProjects.length];

  const handleSwipe = async (direction: 'left' | 'right') => {
    if (direction === 'right') {
      toast.success("Target Acquired", { description: `${currentProject.name} added to watchlist.` });
    }
    setDiscoveryIndex(prev => prev + 1);

    // Persist Action
    try {
       await fetch(`${SERVER_URL}/investor/action`, {
          method: 'POST',
          headers: { 
             'Content-Type': 'application/json',
             'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({ 
             projectId: currentProject.id, 
             action: direction === 'right' ? 'save' : 'reject' 
          })
       });
    } catch (e) {
       console.error("Failed to persist action");
    }
  };

  const rfsChallenges = [
    {
      title: "Blockchain-based Logistics Optimization",
      description: "Seeking solutions for automated supply chain tracking in low-orbit aerospace environments.",
      budget: "250,000",
      matches: [
        { name: "OrbitX Logistics", score: 98 },
        { name: "AeroDyne", score: 74 }
      ]
    },
    {
      title: "Sustainable Seabed Harvesting AI",
      description: "Requirements for autonomous underwater crawlers with zero sediment disturbance protocols.",
      budget: "500,000",
      matches: [
        { name: "DeepSea Mining", score: 95 },
        { name: "Titan Automata", score: 82 }
      ]
    }
  ];

  return (
    <div className="h-full flex flex-col gap-6 min-h-[600px]">
      {/* HUD NAV */}
      <div className="flex bg-white border border-slate-200 p-1 shrink-0">
        {[
          { id: 'discovery', icon: Globe, label: t("investor.discovery.title") },
          { id: 'deepdive', icon: FileSpreadsheet, label: t("investor.deepdive.title") },
          { id: 'rfs', icon: Target, label: t("investor.rfs.title") }
        ].map(item => (
          <button 
            key={item.id}
            onClick={() => setActiveView(item.id as any)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all ${activeView === item.id ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <item.icon size={14} /> {item.label}
          </button>
        ))}
      </div>

      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {activeView === 'discovery' && (
            <motion.div 
              key="discovery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <DiscoveryDossier 
                project={currentProject} 
                onSwipeLeft={() => handleSwipe('left')}
                onSwipeRight={() => handleSwipe('right')}
              />
              <div className="mt-8 flex gap-8 text-[9px] font-black uppercase text-slate-400 tracking-widest">
                 <div className="flex items-center gap-2"><ArrowLeft size={12} /> Reject</div>
                 <div className="flex items-center gap-2">Connect <ArrowRight size={12} /></div>
              </div>
            </motion.div>
          )}

          {activeView === 'deepdive' && (
            <motion.div 
              key="deepdive"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col gap-4"
            >
              <div className="flex justify-between items-end shrink-0">
                <HUDPanel className="px-4 py-2 bg-slate-50">
                   <div className="text-[9px] font-mono uppercase text-slate-500">Query Results: {safeProjects.length} Entries</div>
                </HUDPanel>
                <button className="bg-blue-600 text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-blue-500 shadow-sm flex items-center gap-2">
                   <Download size={12} /> Export Data
                </button>
              </div>
              <DeepDiveGrid projects={safeProjects} />
            </motion.div>
          )}

          {activeView === 'rfs' && (
            <motion.div 
              key="rfs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col gap-6"
            >
              <div className="flex justify-between items-end shrink-0">
                <div className="space-y-1">
                  <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Request For Startup</h2>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Open contracts and challenges from enterprise partners.</p>
                </div>
                <button className="bg-slate-900 text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 shadow-sm flex items-center gap-2">
                   <Plus size={12} /> Post Challenge
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pb-6">
                {rfsChallenges.map((challenge, i) => (
                  <RFSChallenge key={i} challenge={challenge} />
                ))}
                
                {/* AI Insight Box */}
                <div className="bg-slate-900 text-white p-6 border-l-4 border-blue-600 flex flex-col justify-center">
                   <div className="flex items-center gap-3 mb-4">
                     <Cpu size={20} className="text-blue-400" />
                     <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">System Insight</span>
                   </div>
                   <p className="text-xs font-mono text-slate-300 leading-relaxed uppercase mb-4">
                     Matching engine active. Scanning 4,200+ global ventures for RFS compatibility.
                   </p>
                   <div className="w-full h-1 bg-slate-800 overflow-hidden">
                     <div className="h-full bg-blue-600 w-2/3 animate-[pulse_2s_infinite]" />
                   </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
