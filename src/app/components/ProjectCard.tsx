import React from "react";
import { motion } from "motion/react";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    description: string;
    category: string;
    qualityScore: number;
    valuation: string;
    author: string;
  };
  index: number;
  tier: 'high' | 'mid' | 'low';
}

export default function ProjectCard({ project, index, tier }: ProjectCardProps) {
  const isHigh = tier === 'high';
  const isMid = tier === 'mid';

  // Tier colors
  const borderColor = isHigh ? 'border-cyan-500' : isMid ? 'border-blue-500' : 'border-slate-700';
  const accentColor = isHigh ? 'bg-cyan-500' : isMid ? 'bg-blue-500' : 'bg-slate-700';
  const textColor = isHigh ? 'text-cyan-500' : isMid ? 'text-blue-500' : 'text-slate-500';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`relative bg-slate-900 border-2 ${borderColor} p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.5)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.5)] hover:-translate-y-1 transition-all duration-300 group`}
    >
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1 pr-4">
            <div className={`inline-block px-2 py-0.5 ${accentColor} text-slate-950 mb-2 text-[10px] font-mono font-bold uppercase tracking-widest`}>
              {project.category}
            </div>
            <h3 className="text-2xl font-black uppercase text-white leading-none tracking-tight">{project.name}</h3>
          </div>
          <div className="ml-2">
            <div className={`w-14 h-14 flex items-center justify-center border-2 ${borderColor} bg-slate-950`}>
              <div className="text-center">
                <div className={`text-xl font-black ${textColor}`}>{project.qualityScore}</div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-400 font-mono mb-6 line-clamp-3 leading-relaxed border-l-2 border-slate-800 pl-3">
          {project.description}
        </p>

        {/* Stats */}
        <div className="flex items-end justify-between pt-4 border-t-2 border-slate-800">
          <div>
            <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1">Value</div>
            <div className="text-xl font-black text-white">{project.valuation} <span className="text-xs text-slate-500 font-bold">SC</span></div>
          </div>
          <div className="text-[10px] font-mono text-slate-500 uppercase text-right">
             ARCHITECT<br/>
             <span className="text-white font-bold">{project.author}</span>
          </div>
        </div>
      </div>
      
      {/* Corner Accents */}
      <div className={`absolute top-0 right-0 w-4 h-4 bg-slate-950 border-b-2 border-l-2 ${borderColor}`} />
    </motion.div>
  );
}