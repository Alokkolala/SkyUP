import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import {
    Plus,
    Filter,
    Database,
    Layers,
    Activity,
    Zap,
    Box,
    Cpu,
    Server,
    Terminal,
    Crosshair,
    Shield,
    Gauge,
    ArrowUpRight,
    Hexagon
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { useSky, Project } from "@/app/context/SkyContext";
import { useLanguage } from "@/app/context/LangContext";
import AppLayout from "@/app/components/AppLayout";
import { CreateStartupModal } from "@/app/components/CreateStartupModal";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { TechLogo } from "@/app/components/TechLogo";
import { getLocalizedCategory } from "@/utils/localization";


const BlueprintGrid = () => (
    <div className="absolute inset-0 pointer-events-none z-0 opacity-20"
        style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.15) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            backgroundColor: '#ffffff'
        }}
    />
);

const CircularProgress = ({ value, size = 28, stroke = 3, color = "text-white" }: { value: number, size?: number, stroke?: number, color?: string }) => {
    const radius = (size - stroke) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg className="transform -rotate-90 w-full h-full">
                <circle className="text-slate-100" strokeWidth={stroke} stroke="currentColor" fill="transparent" r={radius} cx={size / 2} cy={size / 2} />
                <circle className={color} strokeWidth={stroke} strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="square" stroke="currentColor" fill="transparent" r={radius} cx={size / 2} cy={size / 2} />
            </svg>
            <span className="absolute text-[9px] font-bold text-slate-900 font-mono">{value}</span>
        </div>
    );
};


const StandardCard = ({ project, index }: { project: Project, index: number }) => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const name = project?.name || "Untitled";
    const category = getLocalizedCategory(project?.category || "Uncategorized", t);
    const valuation = project?.valuation || 0;
    const qualityScore = project?.qualityScore || 0;

    return (
        <motion.div
            layoutId={`project-container-${project?.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            onClick={() => navigate(`/startup/${project?.id}`)}
            className="bg-white border border-slate-200 hover:border-blue-400 rounded-none shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group flex flex-col"
        >
            <div className="relative h-44 overflow-hidden bg-slate-100">
                <ImageWithFallback
                    src={project.image || "https://images.unsplash.com/photo-1496096265110-f83ad7f96608?w=800&q=80"}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 bg-white/90 backdrop-blur-md text-[9px] font-black text-slate-700 uppercase rounded-none border border-slate-200 tracking-widest">
                        {category}
                    </span>
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                        <TechLogo seed={name} size={36} className="shadow-md border border-slate-100 bg-white" />
                        <div>
                            <h3 className="text-lg font-black text-slate-900 leading-none group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                                {name}
                            </h3>
                            <div className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest font-mono">
                                ID: {project?.id?.substring(0, 6)}
                            </div>
                        </div>
                    </div>
                    <CircularProgress value={qualityScore} size={32} color="text-blue-600" />
                </div>

                <div className="grid grid-cols-2 gap-4 mt-auto pt-4 border-t border-slate-100">
                    <div>
                        <div className="text-[8px] uppercase font-black text-slate-400 mb-1 tracking-widest">{t("workspace.market.deployed")}</div>
                        <div className="text-sm font-bold text-slate-900 font-mono">SC {(valuation).toLocaleString()}</div>
                    </div>
                    <div className="flex flex-col items-end">
                        <div className="text-[8px] uppercase font-black text-slate-400 mb-1 tracking-widest">{t("startup.velocity")}</div>
                        <div className="text-sm font-bold text-emerald-600 font-mono">+24%</div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default function HangarPage() {
    const { t } = useLanguage();
    const { projects, portfolio } = useSky();
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [filter, setFilter] = useState('All');

    const portfolioCount = portfolio.length;
    const portfolioValuation = portfolio.reduce((sum, p) => sum + (p.valuation || 0), 0);

    const categoryCounts: Record<string, number> = {};
    portfolio.forEach(p => {
        categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });

    const sortedCategories = Object.entries(categoryCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 4)
        .map(([name, count]) => ({
            name,
            count,
            percentage: Math.round((count / portfolioCount) * 100)
        }));

    const filteredProjects = projects.filter(p => filter === 'All' || p.category === filter);

    const CreateAction = (
        <button
            onClick={() => setIsCreateOpen(true)}
            className="px-5 py-2 bg-blue-600 text-white font-bold text-xs rounded-none hover:bg-blue-500 transition-all flex items-center gap-2 shadow-lg border border-blue-500 uppercase tracking-widest"
        >
            <Plus size={14} />
            {t("hangar.action.initiate")}
        </button>
    );

    return (
        <AppLayout title={t("hangar.title")} subtitle={t("hangar.subtitle")} hideHeader={false} action={CreateAction}>
            <div className="relative min-h-screen">
                <BlueprintGrid />

                <div className="relative z-10 flex flex-col lg:flex-row gap-8">

                    <div className="flex-1 min-w-0">
                        <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-4">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setFilter(filter === 'All' ? 'Tech' : 'All')}
                                    className="px-4 py-2 bg-white border border-slate-200 text-slate-600 text-[10px] font-black uppercase tracking-widest hover:border-blue-400 hover:text-blue-600 transition-all shadow-sm"
                                >
                                    <Filter size={12} className="inline mr-2" />
                                    {filter === 'All' ? t("hangar.filter.manifest") : `FILTER: ${filter}`}
                                </button>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">{filteredProjects.length} {t("hangar.records.found")}</span>
                            </div>
                        </div>

                        <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 1100: 3 }}>
                            <Masonry gutter="24px">
                                {filteredProjects.map((project, index) => (
                                    <StandardCard key={project.id || index} project={project} index={index} />
                                ))}
                            </Masonry>
                        </ResponsiveMasonry>
                    </div>

                    <div className="w-full lg:w-80 shrink-0 space-y-6">

                        <div className="bg-white border border-slate-200 p-6 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2">
                                    <Database size={14} className="text-blue-600" />
                                    <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-500">{t("hangar.widget.deck")}</h3>
                                </div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div>
                                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">{t("hangar.widget.capital")}</div>
                                    <div className="text-4xl font-black text-slate-900 tracking-tighter">SC {(portfolioValuation).toLocaleString()}</div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">{t("hangar.widget.assets")}</div>
                                        <div className="text-xl font-mono font-bold text-slate-900">{portfolioCount}</div>
                                    </div>
                                    <div>
                                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">{t("hangar.widget.yield")}</div>
                                        <div className="text-xl font-mono font-bold text-emerald-600">+24%</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white border border-slate-200 p-6 shadow-sm">
                            <div className="flex items-center gap-2 mb-6">
                                <Layers size={14} className="text-blue-600" />
                                <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-500">{t("hangar.widget.allocation")}</h3>
                            </div>

                            <div className="space-y-5">
                                {sortedCategories.map((sector) => (
                                    <div key={sector.name}>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">{getLocalizedCategory(sector.name, t)}</span>
                                            <span className="text-[10px] font-bold text-slate-400 font-mono">{sector.percentage}%</span>
                                        </div>
                                        <div className="w-full bg-slate-100 h-1.5 overflow-hidden">
                                            <div
                                                className="h-full bg-blue-600"
                                                style={{ width: `${sector.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                                {sortedCategories.length === 0 && (
                                    <div className="text-center py-8 text-[10px] text-slate-400 uppercase tracking-widest border border-dashed border-slate-200">
                                        {t("hangar.widget.noassets")}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="bg-white border border-slate-200 p-6 shadow-sm flex flex-col gap-4">
                            <div className="flex items-center gap-2 mb-2">
                                <Activity size={14} className="text-blue-600" />
                                <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-500">{t("hangar.widget.log")}</h3>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100">
                                <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">{t("hangar.widget.session")}</span>
                                <span className="text-[10px] font-mono font-bold text-emerald-600 animate-pulse">LIVE</span>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="text-center">
                                    <div className="text-3xl font-black text-slate-900 tracking-tighter">{portfolioCount}</div>
                                    <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{t("hangar.widget.confirmed")}</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-black text-slate-300 tracking-tighter">--</div>
                                    <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{t("discovery.widget.pending")}</div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <CreateStartupModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />

        </AppLayout>
    );
}
