import React from "react";
import { motion } from "motion/react";
import { TrendingUp, Activity, Zap, Radio } from "lucide-react";


const TERMINAL_DATA = [
  { type: "TRND", name: "AI_SECTOR", vol: "4.2B", trend: "up", value: "+14.2%", data: [20, 40, 30, 70, 50, 90, 80, 100] },
  { type: "NEWS", name: "MARS_COLONY", vol: "120M", trend: "stable", value: "FUND_SEC", data: [50, 55, 52, 58, 54, 60, 58, 62] },
  { type: "TRND", name: "BIO_SYNTH", vol: "800M", trend: "down", value: "-2.1%", data: [80, 70, 60, 65, 50, 40, 45, 30] },
  { type: "ALRT", name: "WHALE_ENTRY", vol: "N/A", trend: "up", value: "SEC_7G", data: [10, 20, 15, 80, 85, 90, 95, 100] },
  { type: "DATA", name: "NEURAL_LINK", vol: "2.1B", trend: "up", value: "+5.4%", data: [40, 45, 42, 60, 55, 70, 65, 75] },
  { type: "TRND", name: "QUANTUM_NET", vol: "1.5B", trend: "up", value: "+8.9%", data: [30, 35, 40, 50, 45, 60, 70, 85] },
  { type: "NEWS", name: "ORBITAL_STN", vol: "900M", trend: "stable", value: "ONLINE", data: [60, 62, 61, 63, 62, 64, 63, 65] },
];

const SimpleSparkline = ({ data, color }: { data: number[]; color: string }) => {
  const width = 60;
  const height = 20;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * height;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={width} height={height} className="overflow-visible">
      <motion.path
        d={`M ${points}`}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
    </svg>
  );
};

export default function LiveTerminal() {
  return (
    <div className="w-80 h-full border-l border-slate-800 bg-[#0f172a]/95 p-6 flex flex-col font-sans">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
          Live Terminal
          <span className="text-sky-500 animate-pulse text-sm">_</span>
        </h3>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-ping" />
        </div>
      </div>

      <div className="flex flex-col gap-8 overflow-y-auto pr-2 custom-scrollbar">
        {TERMINAL_DATA.map((item, index) => {
          const isUp = item.trend === "up";
          const isDown = item.trend === "down";
          const color = isUp ? "#34d399" : isDown ? "#f87171" : "#38bdf8"; // Emerald / Red / Sky
          const textColor = isUp ? "text-emerald-400" : isDown ? "text-red-400" : "text-sky-400";

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group flex items-center justify-between cursor-pointer hover:bg-slate-800/30 p-2 -mx-2 rounded-lg transition-colors"
            >
              <div className="flex flex-col gap-1">
                <div className="text-[11px] font-bold text-slate-300 tracking-tight group-hover:text-sky-300 transition-colors uppercase">
                  <span className="text-slate-500 opacity-50 mr-1">[{item.type}]</span>
                  {item.name}
                </div>
                <div className="text-[9px] font-bold text-slate-500 tracking-wider">
                  VOL: {item.vol}
                </div>
              </div>

              <div className="flex flex-col items-end gap-1">
                <SimpleSparkline data={item.data} color={color} />
                <span className={`text-[10px] font-black tracking-wider ${textColor}`}>
                  {item.value}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-auto pt-6 border-t border-slate-800/50">
        <div className="flex items-center justify-between text-[9px] text-slate-600 font-bold uppercase tracking-widest">
          <span>System: Stable</span>
          <div className="flex gap-1">
            {[1, 2, 3].map(i => (
              <div key={i} className={`w-1 h-3 bg-slate-800 ${i === 3 ? 'animate-pulse bg-sky-900' : ''}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
