import React, { useState, useEffect } from "react";
import { 
  Users, 
  Scale, 
  FlaskConical, 
  Megaphone, 
  CheckCircle2, 
  Circle,
  AlertCircle,
  Info,
  ChevronRight,
  Plus,
  Activity,
  TrendingUp,
  PieChart as PieChartIcon
} from "lucide-react";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip 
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

// --- MOCK DATA FOR PLACEHOLDERS ---
// (Used only to render the charts for visual structure, but values should represent "Empty/Initial" state if possible)
const EQUITY_DATA = [
  { name: 'Founders', value: 100, color: '#2563eb' },
];

const GROWTH_DATA = [
  { name: 'M1', users: 0 },
  { name: 'M2', users: 0 },
  { name: 'M3', users: 0 },
  { name: 'M4', users: 0 },
  { name: 'M5', users: 0 },
  { name: 'M6', users: 0 },
];

// --- SUB-COMPONENTS ---

const RequestFlag = ({ id, label, icon: Icon, active, onToggle }: any) => (
  <button
    onClick={() => onToggle(id)}
    className={`flex flex-col items-start gap-3 p-5 border transition-all relative overflow-hidden group h-full ${
      active 
        ? 'bg-slate-900 border-slate-900 text-white shadow-lg' 
        : 'bg-white border-slate-200 text-slate-900 hover:border-blue-500'
    }`}
  >
    <div className="flex justify-between w-full items-start">
        <div className={`p-2.5 ${active ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-400 group-hover:text-blue-600'}`}>
           <Icon size={18} />
        </div>
        {active && <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />}
    </div>

    <div>
      <h4 className="text-xs font-black uppercase tracking-tight leading-none mb-2 text-left">{label}</h4>
      <div className={`text-[9px] font-mono uppercase text-left leading-tight ${active ? 'text-slate-400' : 'text-slate-400'}`}>
        {active ? 'Signal Broadcast Active' : 'Signal Inactive'}
      </div>
    </div>
    
    {/* Tech Lines */}
    {active && (
       <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-slate-700 opacity-50" />
    )}
  </button>
);

// --- MAIN MODULE ---

export const CreatorDashboardModule = () => {
  const { t } = useLanguage();
  const [activeRequests, setActiveRequests] = useState<string[]>([]);

  useEffect(() => {
     const loadFlags = async () => {
        try {
           const res = await fetch(`${SERVER_URL}/creator/flags`, {
              headers: { 'Authorization': `Bearer ${publicAnonKey}` }
           });
           if (res.ok) {
              const data = await res.json();
              if (data.flags) setActiveRequests(data.flags);
           }
        } catch (e) {
           console.error("Failed to load flags", e);
        }
     };
     loadFlags();
  }, []);

  const toggleRequest = async (id: string) => {
    // Optimistic Update
    setActiveRequests(prev => 
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );

    // Persist
    try {
       await fetch(`${SERVER_URL}/creator/flags`, {
          method: 'POST',
          headers: { 
             'Content-Type': 'application/json',
             'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({ flagId: id })
       });
       toast.success("Signal Updated", { description: "Ecosystem partners notified." });
    } catch (e) {
       toast.error("Signal Failed", { description: "Connection interrupted." });
    }
  };

  const requests = [
    { id: 'cto', label: t("workspace.creator.flag.cto"), icon: Users },
    { id: 'legal', label: t("workspace.creator.flag.legal"), icon: Scale },
    { id: 'beta', label: t("workspace.creator.flag.beta"), icon: FlaskConical },
    { id: 'marketing', label: t("workspace.creator.flag.marketing"), icon: Megaphone },
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* 2.1 METRICS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* GROWTH CHART */}
        <div className="lg:col-span-8">
           <HUDPanel title={t("workspace.creator.growth")} className="h-[400px]">
             <div className="p-6 h-full flex flex-col">
               <div className="flex-1 w-full min-h-0">
                 {/* Visual placeholder for empty state since data is 0 */}
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                    <div className="text-slate-300 font-mono text-xs uppercase">No Traffic Data Detected</div>
                 </div>
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={GROWTH_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                     <defs>
                       <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                         <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                       </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                     <XAxis 
                       dataKey="name" 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600, fontFamily: 'monospace' }} 
                     />
                     <YAxis 
                       axisLine={false} 
                       tickLine={false} 
                       tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600, fontFamily: 'monospace' }} 
                     />
                     <RechartsTooltip 
                       contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '0', color: '#fff' }}
                       itemStyle={{ color: '#60a5fa', fontSize: '11px', fontFamily: 'monospace', textTransform: 'uppercase' }}
                       labelStyle={{ color: '#94a3b8', fontSize: '10px', marginBottom: '4px' }}
                     />
                     <Area 
                       type="monotone" 
                       dataKey="users" 
                       stroke="#2563eb" 
                       strokeWidth={2}
                       fillOpacity={1} 
                       fill="url(#colorUsers)" 
                       activeDot={{ r: 4, strokeWidth: 0, fill: '#fff' }}
                     />
                   </AreaChart>
                 </ResponsiveContainer>
               </div>
               
               {/* Chart Legend / Stats */}
               <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div className="flex gap-6">
                     <div>
                        <div className="text-[9px] font-black uppercase text-slate-400">Total Users</div>
                        <div className="text-lg font-black text-slate-900 font-mono">0</div>
                     </div>
                     <div>
                        <div className="text-[9px] font-black uppercase text-slate-400">MoM Growth</div>
                        <div className="text-lg font-black text-emerald-600 font-mono">0%</div>
                     </div>
                  </div>
                  <button className="text-[10px] font-black uppercase text-blue-600 hover:underline flex items-center gap-1">
                     Full Report <ChevronRight size={10} />
                  </button>
               </div>
             </div>
           </HUDPanel>
        </div>

        {/* EQUITY PIE */}
        <div className="lg:col-span-4 flex flex-col gap-6">
           <HUDPanel title={t("workspace.creator.equity")} className="flex-1 min-h-[300px]">
             <div className="p-6 h-full flex flex-col justify-center">
                <div className="h-[180px] w-full relative">
                   {/* Center Text */}
                   <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center">
                         <div className="text-[9px] font-black uppercase text-slate-400">Cap Table</div>
                         <div className="text-lg font-black text-slate-900">100%</div>
                      </div>
                   </div>
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie
                         data={EQUITY_DATA}
                         cx="50%"
                         cy="50%"
                         innerRadius={60}
                         outerRadius={75}
                         paddingAngle={4}
                         dataKey="value"
                         stroke="none"
                       >
                         {EQUITY_DATA.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                         ))}
                       </Pie>
                       <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', fontSize: '10px', textTransform: 'uppercase' }} />
                     </PieChart>
                   </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 mt-4">
                  {EQUITY_DATA.map((item, i) => (
                    <div key={i} className="flex items-center justify-between border-b border-slate-50 pb-1">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-[9px] font-black uppercase text-slate-500">{item.name}</span>
                      </div>
                      <span className="text-[9px] font-mono text-slate-900">{item.value}%</span>
                    </div>
                  ))}
                </div>
             </div>
           </HUDPanel>

           {/* Quick Add Metric */}
           <div className="bg-slate-900 p-4 border-l-4 border-blue-600">
             <div className="flex justify-between items-center mb-2">
                <h3 className="text-[10px] font-black uppercase text-white tracking-widest">Available Metrics</h3>
                <Plus size={14} className="text-blue-400" />
             </div>
             <div className="grid grid-cols-2 gap-2">
               {['Revenue', 'Churn', 'CAC', 'LTV'].map(m => (
                 <button key={m} className="px-2 py-1.5 bg-slate-800 text-[9px] font-mono text-slate-400 uppercase hover:text-white hover:bg-blue-600 transition-colors text-left">
                   + {m}
                 </button>
               ))}
             </div>
           </div>
        </div>
      </div>

      {/* 2.2 RESOURCE REQUESTS (FLAGS) */}
      <HUDPanel title={t("workspace.creator.requests")}>
        <div className="p-8">
           <div className="flex justify-between items-start mb-6">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest max-w-2xl">
                 Active flags are broadcast to the Sky Up partner network.
              </p>
              <div className="flex gap-4 text-[9px] font-black uppercase tracking-widest">
                 <div className="flex items-center gap-2 text-blue-600">
                    <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" /> Live
                 </div>
                 <div className="flex items-center gap-2 text-slate-400">
                    <span className="w-2 h-2 bg-slate-300 rounded-full" /> Inactive
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {requests.map((req) => (
                <RequestFlag 
                  key={req.id}
                  {...req}
                  active={activeRequests.includes(req.id)}
                  onToggle={toggleRequest}
                />
              ))}
           </div>
        </div>
      </HUDPanel>
    </div>
  );
};
