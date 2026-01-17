import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence, useSpring } from "motion/react";
import { useSky, Project } from "@/app/context/SkyContext";
import {
    X,
    Check,
    Crosshair,
    Database,
    Zap,
    Globe,
    Leaf,
    Cpu,
    MapPin,
    TrendingUp,
    Activity,
    Layers,
    Terminal,
    Box,
    Server,
    ScanLine,
    Signal,
    Orbit,
    Code,
    BarChart,
    PieChart,
    DollarSign,
    Lock
} from "lucide-react";
import AppLayout from "@/app/components/AppLayout";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { TechLogo } from "@/app/components/TechLogo";
import { useLanguage } from "@/app/context/LangContext";
import { OrbitalBackground } from "@/app/components/OrbitalBackground";
import { getLocalizedCategory, getLocalizedStage } from "@/utils/localization";



const PROJECT_IMAGES: Record<string, string> = {
    '1': "https://images.unsplash.com/photo-1633174074875-f09b1b53ecf6?w=1080&q=80",
    '2': "https://images.unsplash.com/photo-1757206637636-d7af11d74648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwaHlwZXJzb25pYyUyMGRyb25lJTIwaW4lMjBmbGlnaHQlMjBhYm92ZSUyMGNsb3Vkc3xlbnwxfHx8fDE3Njg2Njc0Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    '3': "https://images.unsplash.com/photo-1759536588260-e708d399a2ce?w=1080&q=80",
    '4': "https://images.unsplash.com/photo-1611759386222-9ac905b251d0?w=1080&q=80",
    '5': "https://images.unsplash.com/photo-1601601319316-bace8ae2b548?w=1080&q=80",
    '6': "https://images.unsplash.com/photo-1734230066591-2700d85aaf11?w=1080&q=80",
    '7': "https://images.unsplash.com/photo-1748194449456-a6a59f63dcc8?w=1080&q=80",
    '8': "https://images.unsplash.com/photo-1743763892188-df7d110ccf4a?w=1080&q=80",
    '9': "https://images.unsplash.com/photo-1697325320142-28beaededbf3?w=1080&q=80",
    '10': "https://images.unsplash.com/photo-1605578997379-4a580bea5853?w=1080&q=80"
};



const MicroSparkline = ({ color = "#2563eb", isUp = true }: { color?: string, isUp?: boolean }) => {
    const d = isUp
        ? "M0 10 L5 8 L10 11 L15 5 L20 7 L25 3 L30 0"
        : "M0 0 L5 4 L10 2 L15 8 L20 6 L25 10 L30 12";

    return (
        <svg width="40" height="20" viewBox="0 0 30 12" className="overflow-visible opacity-80">
            <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
};

const CardSparkline = () => (
    <div className="absolute inset-x-0 bottom-0 h-32 opacity-10 pointer-events-none z-0">
        <svg viewBox="0 0 400 100" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0 100 L0 60 L40 80 L80 40 L120 70 L160 30 L200 50 L240 20 L280 60 L320 10 L360 40 L400 0 L400 100 Z" fill="url(#sparkGradient)" />
            <path d="M0 60 L40 80 L80 40 L120 70 L160 30 L200 50 L240 20 L280 60 L320 10 L360 40 L400 0" fill="none" stroke="#2563eb" strokeWidth="2" />
            <defs>
                <linearGradient id="sparkGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
            </defs>
        </svg>
    </div>
);



const HangarWidget = ({ allProjects, likedCount, dislikedCount }: { allProjects: Project[], likedCount: number, dislikedCount: number }) => {
    const { t } = useLanguage();
    const totalCount = allProjects.length;
    const activeCount = Math.floor(totalCount * 0.8);
    const scannedCount = likedCount + dislikedCount;

    const categoryCounts: Record<string, number> = {};
    allProjects.forEach(p => {
        categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    });

    const sortedCategories = Object.entries(categoryCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 4)
        .map(([name, count]) => ({
            name,
            count,
            percentage: Math.round((count / totalCount) * 100)
        }));

    return (
        <div className="hidden lg:flex flex-col w-80 h-full pt-20 px-6 gap-8 z-20 border-r border-blue-100 bg-white/80 backdrop-blur-xl font-sans relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

            <div className="relative group">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Database size={14} className="text-blue-600" />
                        <h3 className="font-black text-slate-500 text-[10px] uppercase tracking-[0.2em]">{t("discovery.widget.manifest")}</h3>
                    </div>
                </div>

                <div className="flex gap-4">
                    <div className="flex-1 bg-white text-slate-900 flex flex-col justify-center px-4 py-4 rounded-sm border border-blue-100 shadow-lg relative overflow-hidden group-hover:border-blue-400 transition-colors">
                        <span className="text-[9px] font-mono text-slate-400 tracking-widest z-10 mb-1">{t("discovery.widget.total")}</span>
                        <div className="flex items-baseline gap-2 z-10">
                            <span className="text-4xl font-black text-slate-900 tracking-tighter">{totalCount}</span>
                            <span className="text-[10px] font-bold text-blue-600 uppercase">{t("discovery.widget.deployed")}</span>
                        </div>
                    </div>

                    <div className="w-20 flex flex-col justify-between py-1">
                        <div className="text-right">
                            <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{t("discovery.widget.active")}</div>
                            <div className="text-xl font-black text-slate-800">{activeCount}</div>
                        </div>
                        <div className="text-right">
                            <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{t("discovery.widget.pending")}</div>
                            <div className="text-xl font-black text-slate-400">{totalCount - activeCount}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative">
                <div className="flex items-center gap-2 mb-4 border-b border-blue-100 pb-2">
                    <Layers size={14} className="text-blue-600" />
                    <h3 className="font-black text-slate-500 text-[10px] uppercase tracking-[0.2em]">{t("discovery.widget.dominance")}</h3>
                </div>

                <div className="space-y-4">
                    {sortedCategories.map((sector, i) => (
                        <div key={sector.name} className="group relative">
                            <div className="flex justify-between items-end mb-1 relative z-10">
                                <span className="text-[9px] font-black text-slate-700 uppercase tracking-wider group-hover:text-blue-600 transition-colors">{getLocalizedCategory(sector.name, t)}</span>
                                <span className="text-[9px] font-mono font-bold text-slate-400">{sector.percentage}%</span>
                            </div>
                            <div className="h-1 w-full bg-blue-50 rounded-full overflow-hidden relative backdrop-blur-sm">
                                <div
                                    className={`absolute inset-y-0 left-0 transition-all duration-1000 ${i === 0 ? 'bg-blue-600' : i === 1 ? 'bg-sky-400' : 'bg-slate-300'}`}
                                    style={{ width: `${sector.percentage}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 flex flex-col relative overflow-hidden border border-blue-200 bg-blue-50/50 backdrop-blur-md shadow-sm group min-h-[160px] rounded-sm">
                <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
                    <Crosshair size={14} className="text-blue-600" />
                    <h3 className="font-black text-blue-900 text-[9px] uppercase tracking-[0.2em]">{t("discovery.widget.log")}</h3>
                </div>

                <div className="flex-1 grid grid-cols-2 gap-px bg-blue-200/50 mt-12 mb-2 mx-2 border border-blue-200">
                    <div className="bg-white/90 p-3 flex flex-col items-center justify-center relative hover:bg-white transition-colors">
                        <div className="text-[8px] font-bold text-blue-900/60 uppercase tracking-widest mb-1">{t("discovery.widget.acquired")}</div>
                        <div className="text-3xl font-black text-blue-600 tracking-tighter">{likedCount}</div>
                    </div>
                    <div className="bg-white/90 p-3 flex flex-col items-center justify-center relative hover:bg-white transition-colors">
                        <div className="text-[8px] font-bold text-slate-500/60 uppercase tracking-widest mb-1">{t("discovery.widget.passed")}</div>
                        <div className="text-3xl font-black text-slate-400 tracking-tighter">{dislikedCount}</div>
                    </div>
                </div>

                <div className="p-3 pt-0 relative z-10">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-[8px] font-bold text-blue-900/50 uppercase tracking-widest">{t("discovery.widget.coverage")}</span>
                        <span className="text-[8px] font-mono font-bold text-blue-600">{Math.round((scannedCount / Math.max(totalCount, 1)) * 100)}%</span>
                    </div>
                    <div className="w-full bg-blue-100 h-1 overflow-hidden rounded-full">
                        <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${(scannedCount / Math.max(totalCount, 1)) * 100}%` }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const MarketFeed = () => {
    const { t } = useLanguage();
    const tickerItems = [
        { tag: 'TRND', name: 'AI_SECTOR', value: '+14.2%', vol: '4.2B', up: true },
        { tag: 'NEWS', name: 'MARS_COLONY', value: 'FUND_SEC', vol: '120M', up: true, isStatus: true },
        { tag: 'TRND', name: 'BIO_SYNTH', value: '-2.1%', vol: '800M', up: false },
        { tag: 'ALRT', name: 'WHALE_ENTRY', value: 'SEC_7G', vol: 'N/A', up: true, isStatus: true },
        { tag: 'DATA', name: 'NEURAL_LINK', value: '+5.4%', vol: '2.1B', up: true },
    ];

    return (
        <div className="hidden lg:flex flex-col w-80 h-full pt-20 px-6 gap-6 z-20 border-l border-blue-100 bg-white/80 backdrop-blur-xl font-mono text-xs">
            <div className="flex items-center justify-end gap-2 mb-4 w-full border-b border-blue-100 pb-2">
                <Signal size={14} className="text-blue-500 animate-pulse" />
                <h3 className="font-black text-slate-500 uppercase tracking-widest font-sans">{t("discovery.terminal.live")}</h3>
            </div>
            <div className="w-full flex flex-col gap-6">
                {tickerItems.map((item, i) => (
                    <div key={i} className="group cursor-pointer flex items-center justify-between w-full hover:bg-blue-50/50 p-2 -mx-2 rounded-sm transition-colors border border-transparent hover:border-blue-100">
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2 mb-1">
                                <span className={`text-[9px] font-bold uppercase px-1 py-0.5 rounded-sm ${item.tag === 'ALRT' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-500'}`}>{item.tag}</span>
                                <span className="text-[10px] font-bold text-slate-800 uppercase tracking-tight">{item.name}</span>
                            </div>
                            <span className="text-[9px] text-slate-400 tracking-wide">VOL: {item.vol}</span>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                            <MicroSparkline color={item.up ? "#2563eb" : "#ef4444"} isUp={item.up} />
                            <span className={`text-[10px] font-black tracking-wider ${item.up ? 'text-blue-600' : 'text-red-500'}`}>{item.value}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};



interface SwipeCardProps {
    project: Project;
    onSwipe: (id: string, dir: "left" | "right") => void;
    index: number;
}

const SwipeCard = React.forwardRef<HTMLDivElement, SwipeCardProps>(({ project, onSwipe, index }, ref) => {
    const { t } = useLanguage();
    const x = useMotionValue(0);
    const xSpring = useSpring(x, { stiffness: 100, damping: 40 });
    const rotate = useTransform(xSpring, [-200, 200], [-8, 8]);

    const borderLeftOpacity = useTransform(xSpring, [-150, -50], [1, 0]);
    const borderRightOpacity = useTransform(xSpring, [50, 150], [0, 1]);

    const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: { offset: { x: number } }) => {
        if (info.offset.x > 120) onSwipe(project.id, "right");
        else if (info.offset.x < -120) onSwipe(project.id, "left");
    };

    const imageSrc = project.image || PROJECT_IMAGES[project.id] || PROJECT_IMAGES['1'];
    const isTop = index === 0;

    const tags = [
        getLocalizedCategory(project.category, t),
        getLocalizedStage(project.stage, t)
    ];

    const stackOffset = index * 4;
    const stackScale = 1 - (index * 0.05);
    const stackOpacity = Math.max(0, 1 - (index * 0.2));

    return (
        <motion.div
            ref={ref}
            drag={isTop ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={handleDragEnd}
            style={{ x: isTop ? x : 0, y: isTop ? 0 : -stackOffset, scale: isTop ? 1 : stackScale, rotate: isTop ? rotate : 0, zIndex: 100 - index }}
            className={`absolute w-full max-w-[440px] h-[680px] ${isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'}`}
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: stackScale, y: isTop ? 0 : -stackOffset, opacity: stackOpacity, filter: isTop ? "blur(0px)" : "blur(2px) grayscale(50%)" }}
            exit={{ x: x.get() < 0 ? -1000 : 1000, rotate: x.get() < 0 ? -20 : 20, opacity: 0, transition: { duration: 0.4, ease: "easeIn" } }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
            <div className="relative w-full h-full bg-white border border-slate-200 overflow-hidden shadow-2xl group rounded-sm flex flex-col">
                <motion.div style={{ opacity: borderLeftOpacity }} className="absolute inset-0 z-50 bg-red-50/80 backdrop-blur-sm pointer-events-none flex items-center justify-center">
                    <div className="border-4 border-red-500 text-red-500 px-8 py-4 font-black uppercase tracking-widest text-4xl -rotate-12 shadow-xl bg-white">{t("discovery.swipe.pass")}</div>
                </motion.div>
                <motion.div style={{ opacity: borderRightOpacity }} className="absolute inset-0 z-50 bg-blue-50/80 backdrop-blur-sm pointer-events-none flex items-center justify-center">
                    <div className="border-4 border-blue-500 text-blue-600 px-8 py-4 font-black uppercase tracking-widest text-4xl rotate-12 shadow-xl bg-white">{t("discovery.swipe.acquire")}</div>
                </motion.div>

                <div className="relative h-[55%] w-full bg-slate-900 group shrink-0">
                    <ImageWithFallback src={imageSrc} alt={project.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />

                    <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10">
                        <div className="flex flex-col gap-2">
                            <div className="bg-white/90 backdrop-blur-md px-3 py-1 border border-blue-100 flex items-center gap-2 shadow-sm rounded-sm self-start">
                                <ScanLine size={12} className="text-blue-600" />
                                <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">ID: {project.id.slice(0, 4)}</span>
                            </div>
                            <TechLogo seed={project.name} size={48} className="shadow-lg border border-white bg-white/50 backdrop-blur-md" />
                        </div>

                        <div className="bg-slate-900/90 backdrop-blur-md p-3 border border-slate-700 shadow-xl rounded-sm flex flex-col items-center ring-1 ring-white/10">
                            <div className="flex items-center gap-1 mb-1">
                                <Cpu size={12} className="text-emerald-400 animate-pulse" />
                                <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">{t("discovery.card.ai_score")}</span>
                            </div>
                            <div className="flex items-baseline gap-0.5">
                                <span className="text-2xl font-black text-white tracking-tighter">{project.qualityScore || 92}</span>
                                <span className="text-[10px] font-bold text-slate-500">/100</span>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                        <h2 className="text-4xl font-black text-white tracking-tighter leading-[0.9] uppercase drop-shadow-md mb-3">{project.name}</h2>
                        <div className="flex flex-wrap gap-2">
                            {tags.map((tag, i) => (
                                <span key={i} className="px-2 py-1 border border-white/20 text-[9px] font-bold uppercase text-white bg-white/10 backdrop-blur-md tracking-wider rounded-sm">{tag}</span>
                            ))}
                            <span className="px-2 py-1 border border-emerald-500/30 text-[9px] font-bold uppercase text-emerald-400 bg-emerald-900/40 backdrop-blur-md tracking-wider rounded-sm flex items-center gap-1">
                                <Check size={10} /> {t("discovery.card.verified")}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 bg-white p-6 flex flex-col relative z-10">
                    <CardSparkline />
                    <div className="relative z-10 flex flex-col h-full gap-5">

                        <div className="border-b border-slate-100 pb-4">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <Zap size={14} className="text-blue-600" />
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t("discovery.card.solution_brief")}</span>
                                </div>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed font-medium line-clamp-3">
                                {project.solution || project.description || "Developing autonomous infrastructure for the next generation of orbital habitats, reducing logistical overhead by 40% through advanced AI-driven trajectory optimization."}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mt-auto">
                            <div className="bg-slate-50 p-3 rounded-sm border border-slate-100 flex flex-col justify-between">
                                <div className="flex items-center gap-2 text-slate-400 mb-1">
                                    <Orbit size={12} />
                                    <span className="text-[9px] font-black uppercase tracking-widest">{t("discovery.card.valuation")}</span>
                                </div>
                                <div className="text-lg font-black text-slate-900 tracking-tight font-mono">
                                    ${(project.valuation / 1000000).toFixed(1)}M
                                </div>
                            </div>

                            <div className="bg-blue-50/50 p-3 rounded-sm border border-blue-100 flex flex-col justify-between">
                                <div className="flex items-center gap-2 text-blue-600 mb-1">
                                    <TrendingUp size={12} />
                                    <span className="text-[9px] font-black uppercase tracking-widest">{t("discovery.card.growth")}</span>
                                </div>
                                <div className="text-lg font-black text-blue-600 tracking-tight font-mono flex items-center gap-1">
                                    +{(project.qualityScore ? (project.qualityScore / 3.5).toFixed(1) : "24.5")}%
                                    <Activity size={12} />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                            <div className="flex items-center gap-1.5 text-slate-500">
                                <MapPin size={12} />
                                <span className="text-[10px] font-bold uppercase tracking-wide">{project.location || t("discovery.card.global_hq")}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-400">
                                <Layers size={12} />
                                <span className="text-[10px] font-mono">{t("discovery.card.est")} {project.founded || "2024"}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
});

SwipeCard.displayName = "SwipeCard";

export default function DiscoveryPage() {
    const { t } = useLanguage();
    const { projects, addToPortfolio } = useSky();
    const [localProjects, setLocalProjects] = useState(projects);
    const [likedProjects, setLikedProjects] = useState<Project[]>([]);

    const handleSwipe = (id: string, direction: "left" | "right") => {
        const project = localProjects.find(p => p.id === id);
        if (!project) return;
        if (direction === "right") {
            addToPortfolio(project);
            setLikedProjects(prev => [project, ...prev]);
        }
        setLocalProjects(prev => prev.filter(p => p.id !== id));
    };

    const stackProjects = localProjects.slice(0, 4);
    const likedCount = likedProjects.length;
    const dislikedCount = (projects.length - localProjects.length) - likedCount;

    return (
        <AppLayout title={t("discovery.title")} subtitle={t("discovery.subtitle")} hideHeader={false} fullWidth={true}>
            <OrbitalBackground />
            <div className="relative w-full h-[calc(100vh-80px)] overflow-hidden flex">
                <div className="relative z-20 h-full flex-shrink-0">
                    <HangarWidget likedCount={likedCount} dislikedCount={dislikedCount} allProjects={projects} />
                </div>
                <div className="flex-1 relative z-10 flex flex-col items-center justify-center h-full">
                    {localProjects.length === 0 && (
                        <div className="text-center bg-white/90 backdrop-blur-xl p-12 shadow-2xl border border-blue-200 mt-10">
                            <h3 className="text-2xl font-black text-slate-900 mb-2 uppercase tracking-tighter">{t("discovery.empty.title")}</h3>
                            <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">{t("discovery.empty.desc")}</p>
                        </div>
                    )}
                    <div className="relative w-full max-w-[440px] h-[680px]">
                        <AnimatePresence>
                            {stackProjects.map((p, i) => (
                                <SwipeCard key={p.id} project={p} onSwipe={handleSwipe} index={i} />
                            )).reverse()}
                        </AnimatePresence>
                    </div>
                </div>
                <div className="relative z-20 h-full flex-shrink-0">
                    <MarketFeed />
                </div>
            </div>
        </AppLayout>
    );
}
