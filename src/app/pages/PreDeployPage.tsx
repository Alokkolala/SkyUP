import React, { useState } from 'react';
import {
    ArrowLeft,
    Rocket,
    Target,
    Users,
    FileText,
    TrendingUp,
    AlertTriangle,
    Calendar,
    DollarSign,
    PieChart,
    Briefcase,
    Layers,
    CheckCircle,
    XCircle,
    Clock
} from 'lucide-react';

interface Venture {
    name?: string;
    description?: string;
    valuation?: number;
    [key: string]: unknown;
}

interface PreDeployPageProps {
    venture: Venture;
    onBack: () => void;
}

interface HUDSectionProps {
    title: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    children: React.ReactNode;
    className?: string;
}


const HUDSection = ({ title, icon: Icon, children, className = "" }: HUDSectionProps) => (
    <div className={`border border-slate-200 bg-white ${className}`}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2">
                <Icon size={14} className="text-sky-600" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">{title}</h3>
            </div>
            <div className="flex gap-1">
                <div className="w-1 h-1 bg-slate-300 rounded-full" />
                <div className="w-1 h-1 bg-slate-300 rounded-full" />
                <div className="w-1 h-1 bg-slate-300 rounded-full" />
            </div>
        </div>
        <div className="p-4">
            {children}
        </div>
    </div>
);

const MetricRow = ({ label, value, sub, trend }: { label: string; value: string; sub?: string; trend?: 'up' | 'down' }) => (
    <div className="flex justify-between items-center py-2 border-b border-slate-100 last:border-0">
        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">{label}</span>
        <div className="text-right">
            <div className="text-xs font-mono font-bold text-slate-900">{value}</div>
            {sub && <div className={`text-[9px] font-mono ${trend === 'up' ? 'text-emerald-600' : 'text-slate-400'}`}>{sub}</div>}
        </div>
    </div>
);

const ProgressBar = ({ label, value, color = "bg-sky-600" }: { label: string; value: number; color?: string }) => (
    <div className="mb-3">
        <div className="flex justify-between text-[9px] uppercase font-bold text-slate-500 mb-1 tracking-wider">
            <span>{label}</span>
            <span>{value}%</span>
        </div>
        <div className="h-1 bg-slate-100 w-full">
            <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
        </div>
    </div>
);

export const PreDeployPage = ({ venture, onBack }: PreDeployPageProps) => {

    const capTable = [
        { role: "Founders", share: "60%", equity: "$3.2M" },
        { role: "Seed Investors", share: "20%", equity: "$1.1M" },
        { role: "Option Pool", share: "15%", equity: "$800k" },
        { role: "Advisors", share: "5%", equity: "$250k" },
    ];

    const tasks = [
        { id: "T-104", task: "Finalize Smart Contract Audit", status: "In Progress", owner: "Dev Team", prio: "High" },
        { id: "T-105", task: "Legal Entity Incorporation", status: "Done", owner: "Legal", prio: "Crit" },
        { id: "T-106", task: "Q3 Marketing Strategy", status: "Pending", owner: "Growth", prio: "Med" },
        { id: "T-107", task: "Payment Gateway Integration", status: "In Progress", owner: "Dev Team", prio: "High" },
    ];

    const competitors = [
        { name: "AlphaGrid", threat: "High", share: "35%" },
        { name: "BlueOcean", threat: "Med", share: "15%" },
        { name: "Nexus", threat: "Low", share: "5%" },
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-600 font-sans selection:bg-sky-200">
            <div className="h-14 border-b border-slate-200 bg-white flex items-center px-6 justify-between sticky top-0 z-50">
                <div className="flex items-center gap-6">
                    <button onClick={onBack} className="text-slate-500 hover:text-sky-600 transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                        <ArrowLeft size={16} /> Back
                    </button>
                    <div className="h-6 w-[1px] bg-slate-200" />
                    <div className="flex items-center gap-3">
                        <h1 className="text-sm font-black text-slate-900 uppercase tracking-widest">{venture.name}</h1>
                        <span className={`px-2 py-0.5 text-[9px] font-bold border uppercase tracking-widest ${venture.status === 'READY' ? 'text-sky-600 border-sky-200 bg-sky-50' : 'text-amber-600 border-amber-200 bg-amber-50'}`}>
                            {venture.status} Phase
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-[10px] font-mono text-slate-400">
                    <span>LAST SYNC: 08:42:11 UTC</span>
                    <span>WS-ID: {venture.id * 8392}</span>
                </div>
            </div>

            <div className="p-6 max-w-[1920px] mx-auto">
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white border border-slate-200 p-4 flex justify-between items-end shadow-sm">
                        <div>
                            <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Current Valuation</div>
                            <div className="text-2xl font-mono font-bold text-slate-900">$5.4M</div>
                        </div>
                        <TrendingUp size={16} className="text-emerald-600 mb-1" />
                    </div>
                    <div className="bg-white border border-slate-200 p-4 flex justify-between items-end shadow-sm">
                        <div>
                            <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Burn Rate</div>
                            <div className="text-2xl font-mono font-bold text-slate-900">$42k<span className="text-sm text-slate-400">/mo</span></div>
                        </div>
                        <div className="text-[10px] text-amber-600 font-mono">+12% vs avg</div>
                    </div>
                    <div className="bg-white border border-slate-200 p-4 flex justify-between items-end shadow-sm">
                        <div>
                            <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Cash Runway</div>
                            <div className="text-2xl font-mono font-bold text-slate-900">14.5<span className="text-sm text-slate-400">mo</span></div>
                        </div>
                        <Calendar size={16} className="text-sky-600 mb-1" />
                    </div>
                    <div className="bg-white border border-slate-200 p-4 flex justify-between items-end shadow-sm">
                        <div>
                            <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Team Size</div>
                            <div className="text-2xl font-mono font-bold text-slate-900">8<span className="text-sm text-slate-400"> FTE</span></div>
                        </div>
                        <Users size={16} className="text-indigo-600 mb-1" />
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6">

                    <div className="col-span-12 lg:col-span-3 space-y-6">
                        <HUDSection title="Market Position" icon={PieChart}>
                            <div className="space-y-4">
                                <ProgressBar label="SAM (Serviceable)" value={45} color="bg-emerald-500" />
                                <ProgressBar label="SOM (Obtainable)" value={12} color="bg-sky-600" />
                                <div className="mt-6">
                                    <div className="text-[9px] uppercase font-bold text-slate-500 mb-3 tracking-wider">Top Competitors</div>
                                    {competitors.map((c, i) => (
                                        <div key={i} className="flex justify-between items-center mb-2 last:mb-0 text-xs">
                                            <span className="text-slate-700 font-bold">{c.name}</span>
                                            <span className={`px-1.5 py-0.5 text-[9px] font-mono border ${c.threat === 'High' ? 'border-red-200 text-red-600 bg-red-50' : 'border-slate-200 text-slate-500 bg-slate-50'}`}>
                                                {c.threat}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </HUDSection>

                        <HUDSection title="Cap Table" icon={PieChart}>
                            <div className="space-y-1">
                                {capTable.map((row, i) => (
                                    <MetricRow key={i} label={row.role} value={row.share} sub={row.equity} />
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <div className="flex justify-between items-center">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">Total Raise</span>
                                    <span className="text-xs font-mono font-bold text-emerald-600">$1.25M</span>
                                </div>
                            </div>
                        </HUDSection>
                    </div>

                    <div className="col-span-12 lg:col-span-6 space-y-6">
                        <HUDSection title="Strategic Roadmap" icon={Target} className="h-full">
                            <div className="grid grid-cols-4 gap-2 mb-6 border-b border-slate-200 pb-6">
                                <div className="p-3 bg-slate-50 border border-slate-200 opacity-60">
                                    <div className="text-[9px] text-slate-400 uppercase font-black">Q1 2024</div>
                                    <div className="text-[10px] font-bold text-slate-400 mt-1 line-through">MVP Launch</div>
                                </div>
                                <div className="p-3 bg-sky-50 border border-sky-200 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-2 h-2 bg-sky-500" />
                                    <div className="text-[9px] text-sky-600 uppercase font-black">Q2 2024</div>
                                    <div className="text-[10px] font-bold text-sky-900 mt-1">User Growth</div>
                                </div>
                                <div className="p-3 bg-white border border-slate-200">
                                    <div className="text-[9px] text-slate-400 uppercase font-black">Q3 2024</div>
                                    <div className="text-[10px] font-bold text-slate-600 mt-1">Monetization</div>
                                </div>
                                <div className="p-3 bg-white border border-slate-200">
                                    <div className="text-[9px] text-slate-400 uppercase font-black">Q4 2024</div>
                                    <div className="text-[10px] font-bold text-slate-600 mt-1">Series A</div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between mb-2">
                                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Active Sprints</h4>
                                    <button className="text-[10px] text-sky-600 hover:text-sky-700 font-mono uppercase font-bold">+ New Task</button>
                                </div>
                                <div className="bg-white border border-slate-200 shadow-sm">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-200 bg-slate-50 text-[9px] uppercase text-slate-500 font-bold tracking-wider">
                                                <th className="p-3">ID</th>
                                                <th className="p-3">Task Name</th>
                                                <th className="p-3">Owner</th>
                                                <th className="p-3">Status</th>
                                                <th className="p-3 text-right">Priority</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-xs font-mono">
                                            {tasks.map((t, i) => (
                                                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                                    <td className="p-3 text-slate-400">{t.id}</td>
                                                    <td className="p-3 font-bold text-slate-700">{t.task}</td>
                                                    <td className="p-3 text-slate-500">{t.owner}</td>
                                                    <td className="p-3">
                                                        <span className={`px-2 py-0.5 text-[9px] uppercase font-bold border ${t.status === 'Done' ? 'border-emerald-200 text-emerald-600 bg-emerald-50' :
                                                                t.status === 'Pending' ? 'border-slate-200 text-slate-500 bg-slate-50' :
                                                                    'border-sky-200 text-sky-600 bg-sky-50'
                                                            }`}>
                                                            {t.status}
                                                        </span>
                                                    </td>
                                                    <td className="p-3 text-right">
                                                        <span className={`text-[9px] uppercase font-bold ${t.prio === 'Crit' ? 'text-red-600' :
                                                                t.prio === 'High' ? 'text-amber-600' : 'text-slate-400'
                                                            }`}>
                                                            {t.prio}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </HUDSection>
                    </div>

                    <div className="col-span-12 lg:col-span-3 space-y-6">
                        <HUDSection title="Venture Docs" icon={FileText}>
                            <div className="space-y-2">
                                {[
                                    { name: "Pitch_Deck_v4.pdf", size: "2.4 MB", type: "PDF" },
                                    { name: "Financial_Model_FY24.xls", size: "850 KB", type: "XLS" },
                                    { name: "User_Research_Summary.docx", size: "1.2 MB", type: "DOC" },
                                    { name: "Tech_Stack_Diagram.png", size: "4.1 MB", type: "IMG" }
                                ].map((doc, i) => (
                                    <div key={i} className="flex items-center gap-3 p-2 border border-slate-200 hover:bg-sky-50 hover:border-sky-300 transition-all cursor-pointer group bg-slate-50">
                                        <div className="w-8 h-8 bg-white border border-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-400 group-hover:text-sky-600 group-hover:border-sky-400">
                                            {doc.type}
                                        </div>
                                        <div className="overflow-hidden">
                                            <div className="text-[10px] font-bold text-slate-600 truncate group-hover:text-sky-700 transition-colors">{doc.name}</div>
                                            <div className="text-[9px] text-slate-400 font-mono">{doc.size}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-4 py-2 border border-dashed border-slate-300 text-[10px] font-bold uppercase text-slate-400 hover:border-sky-500 hover:text-sky-600 hover:bg-sky-50 transition-all">
                                + Upload Document
                            </button>
                        </HUDSection>

                        <div className="bg-gradient-to-br from-white to-slate-50 border border-slate-200 p-6 flex flex-col items-center justify-center text-center shadow-sm">
                            <div className="mb-4 relative">
                                <div className="absolute inset-0 bg-sky-200 blur-xl opacity-50 animate-pulse" />
                                <Rocket size={32} className="text-sky-600 relative z-10" />
                            </div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-2">Ready to Deploy?</h3>
                            <p className="text-xs text-slate-500 mb-6 font-mono">
                                All pre-deployment checks must be cleared before launch.
                            </p>
                            <button
                                disabled={venture.status !== 'READY'}
                                className={`
                                    w-full py-3 text-xs font-black uppercase tracking-widest transition-all
                                    ${venture.status === 'READY'
                                        ? 'bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-200'
                                        : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'}
                                `}
                            >
                                {venture.status === 'READY' ? 'Initialize Launch' : 'Locked'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
