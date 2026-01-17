import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, 
  Circle, 
  ArrowRight, 
  Zap, 
  Shield, 
  TrendingUp, 
  Users, 
  Briefcase,
  AlertCircle,
  Clock,
  ChevronRight,
  Milestone,
  Check
} from "lucide-react";
import { useLanguage } from "@/app/context/LangContext";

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

// --- MAIN MODULE ---

interface Task {
  id: string;
  category: 'technical' | 'business' | 'packaging' | 'team';
  title: string;
  description: string;
  completed: boolean;
  impact: number;
}

interface AIRoadmapModuleProps {
  scores: {
    technical: number;
    business: number;
    packaging: number;
    team: number;
  };
  onTaskToggle: (taskId: string) => void;
  completedTasks: string[];
}

export const AIRoadmapModule = ({ scores, onTaskToggle, completedTasks }: AIRoadmapModuleProps) => {
  const { t } = useLanguage();

  // Define potential tasks based on weak points
  const allPossibleTasks: Task[] = useMemo(() => [
    {
      id: 'tech-1',
      category: 'technical',
      title: t("workspace.roadmap.tech1.title"),
      description: t("workspace.roadmap.tech1.desc"),
      completed: completedTasks.includes('tech-1'),
      impact: 12
    },
    {
      id: 'tech-2',
      category: 'technical',
      title: t("workspace.roadmap.tech2.title"),
      description: t("workspace.roadmap.tech2.desc"),
      completed: completedTasks.includes('tech-2'),
      impact: 8
    },
    {
      id: 'biz-1',
      category: 'business',
      title: t("workspace.roadmap.biz1.title"),
      description: t("workspace.roadmap.biz1.desc"),
      completed: completedTasks.includes('biz-1'),
      impact: 15
    },
    {
      id: 'biz-2',
      category: 'business',
      title: t("workspace.roadmap.biz2.title"),
      description: t("workspace.roadmap.biz2.desc"),
      completed: completedTasks.includes('biz-2'),
      impact: 10
    },
    {
      id: 'pack-1',
      category: 'packaging',
      title: t("workspace.roadmap.pack1.title"),
      description: t("workspace.roadmap.pack1.desc"),
      completed: completedTasks.includes('pack-1'),
      impact: 10
    },
    {
      id: 'team-1',
      category: 'team',
      title: t("workspace.roadmap.team1.title"),
      description: t("workspace.roadmap.team1.desc"),
      completed: completedTasks.includes('team-1'),
      impact: 15
    }
  ], [t, completedTasks]);

  // Filter tasks
  const activeTasks = useMemo(() => {
    return allPossibleTasks.filter(task => {
      if (completedTasks.includes(task.id)) return true;
      return scores[task.category] < 85;
    });
  }, [allPossibleTasks, scores, completedTasks]);

  const categoryIcons = {
    technical: Shield,
    business: TrendingUp,
    packaging: Briefcase,
    team: Users
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'technical': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'business': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'packaging': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'team': return 'text-purple-600 bg-purple-50 border-purple-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const completionPercentage = (completedTasks.length / (activeTasks.length + completedTasks.length || 1)) * 100;

  return (
    <div className="space-y-6 pb-12">
      
      {/* HEADER WITH PROGRESS */}
      <HUDPanel className="bg-slate-900 border-slate-800 text-white">
        <div className="p-8 relative overflow-hidden">
           {/* Background Mesh */}
           <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
           />
           
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-4">
                 <div className="p-3 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                    <Milestone size={24} className="text-white" />
                 </div>
                 <div>
                    <h2 className="text-3xl font-black uppercase tracking-tighter italic">Execution Roadmap</h2>
                    <p className="text-xs font-mono text-blue-300 uppercase tracking-widest mt-1">
                      Dynamic Objective Sequence • Version 2.1
                    </p>
                 </div>
              </div>
              
              <div className="w-full max-w-md">
                 <div className="flex justify-between items-end mb-2">
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Sequence Completion</span>
                    <span className="text-xl font-black text-blue-400 font-mono">{Math.round(completionPercentage)}%</span>
                 </div>
                 <div className="h-4 bg-slate-800 w-full border border-slate-700 relative overflow-hidden">
                    <motion.div 
                       initial={{ width: 0 }}
                       animate={{ width: `${completionPercentage}%` }}
                       className="h-full bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.8)]"
                    />
                    {/* Stripes */}
                    <div className="absolute inset-0 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAIklEQVQIW2NkQAKrVq36zwjjgzhhYWGMYAEYB8RmROaABADeOQ8CXl/xfgAAAABJRU5ErkJggg==')] opacity-20" />
                 </div>
              </div>
           </div>
        </div>
      </HUDPanel>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
         
         {/* LEFT: TASK LIST */}
         <div className="lg:col-span-8">
            <HUDPanel title="Active Objectives">
               <div className="p-8 space-y-4">
                 <AnimatePresence mode="popLayout">
                   {activeTasks.length > 0 ? (
                     activeTasks.map((task, idx) => {
                       const Icon = categoryIcons[task.category];
                       const colorClasses = getCategoryColor(task.category);
                       const isCompleted = completedTasks.includes(task.id);

                       return (
                         <motion.div
                           key={task.id}
                           initial={{ opacity: 0, x: -20 }}
                           animate={{ opacity: 1, x: 0 }}
                           exit={{ opacity: 0, scale: 0.95 }}
                           transition={{ delay: idx * 0.05 }}
                           onClick={() => onTaskToggle(task.id)}
                           className={`group relative border-l-4 p-6 transition-all cursor-pointer overflow-hidden ${
                             isCompleted 
                               ? 'bg-slate-50 border-l-emerald-500 border-y border-r border-slate-200 opacity-60' 
                               : 'bg-white border-l-blue-600 border-y border-r border-slate-200 hover:shadow-lg hover:border-l-blue-500'
                           }`}
                         >
                           <div className="flex items-start gap-6 relative z-10">
                             <div className={`mt-1 p-2 rounded-full border-2 transition-all ${isCompleted ? 'border-emerald-500 bg-emerald-50 text-emerald-600' : 'border-slate-200 text-slate-300 group-hover:border-blue-500 group-hover:text-blue-500'}`}>
                               <Check size={16} className={`transition-opacity ${isCompleted ? 'opacity-100' : 'opacity-0'}`} />
                             </div>
                             
                             <div className="flex-1">
                               <div className="flex flex-wrap items-center gap-3 mb-2">
                                 <span className={`text-[9px] font-black uppercase px-2 py-0.5 border ${colorClasses}`}>
                                   {task.category}
                                 </span>
                                 <span className="text-[9px] font-mono text-slate-400 bg-slate-50 px-2 py-0.5 border border-slate-100">
                                    IMPACT: +{task.impact}pts
                                 </span>
                               </div>
                               <h3 className={`text-sm font-black uppercase tracking-tight mb-1 transition-colors ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-900 group-hover:text-blue-600'}`}>
                                 {task.title}
                               </h3>
                               <p className={`text-xs leading-relaxed font-medium ${isCompleted ? 'text-slate-400' : 'text-slate-600'}`}>
                                 {task.description}
                               </p>
                             </div>

                             <div className="self-center">
                               <div className={`p-2 transition-transform duration-300 ${isCompleted ? 'opacity-0' : 'group-hover:translate-x-1'}`}>
                                 <ChevronRight size={20} className="text-slate-300 group-hover:text-blue-600" />
                               </div>
                             </div>
                           </div>
                         </motion.div>
                       );
                     })
                   ) : (
                     <motion.div 
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       className="flex flex-col items-center justify-center p-16 border-2 border-dashed border-slate-200 bg-slate-50 text-center"
                     >
                       <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                          <CheckCircle2 size={32} className="text-emerald-600" />
                       </div>
                       <h3 className="text-sm font-black uppercase text-slate-900 tracking-widest mb-2">{t("workspace.roadmap.all_done")}</h3>
                       <p className="text-xs text-slate-500 font-mono uppercase max-w-xs">
                         All strategic objectives achieved. Awaiting new directives from AI core.
                       </p>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
            </HUDPanel>
         </div>

         {/* RIGHT: INSIGHTS */}
         <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900 text-white p-6 border-l-4 border-amber-500 shadow-lg relative overflow-hidden">
               <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500 blur-[50px] opacity-20" />
               <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4 text-amber-500">
                    <AlertCircle size={18} />
                    <span className="text-[10px] font-black uppercase tracking-widest">AI Predictive Logic</span>
                  </div>
                  <p className="text-xs font-mono leading-relaxed opacity-90 mb-4">
                    Based on current market volatility, prioritizing <span className="text-amber-400 font-bold">Technical Maturity</span> tasks will maximize valuation stability for the upcoming Q3 window.
                  </p>
                  <div className="h-px w-full bg-white/10 my-4" />
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-slate-400">
                     <span>Next Review</span>
                     <span>48 Hours</span>
                  </div>
               </div>
            </div>

            <HUDPanel title="Strategic Velocity">
               <div className="p-6">
                  <div className="flex items-center gap-4 mb-6">
                     <div className="p-3 bg-blue-50 text-blue-600">
                        <TrendingUp size={20} />
                     </div>
                     <div>
                        <div className="text-2xl font-black text-slate-900">2.4x</div>
                        <div className="text-[9px] font-mono text-slate-400 uppercase">Execution Rate vs Sector Avg</div>
                     </div>
                  </div>
                  <div className="space-y-3">
                     {[1, 2, 3].map(i => (
                        <div key={i} className="h-2 bg-slate-100 w-full overflow-hidden rounded-sm">
                           <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${60 + (i * 15)}%` }}
                              transition={{ duration: 1, delay: i * 0.2 }}
                              className={`h-full ${i === 2 ? 'bg-emerald-500' : 'bg-blue-600'}`}
                           />
                        </div>
                     ))}
                  </div>
                  <p className="mt-4 text-[9px] text-slate-400 font-mono text-center uppercase">
                     Data synced from Jira/Linear/GitHub
                  </p>
               </div>
            </HUDPanel>
         </div>

      </div>
    </div>
  );
};
