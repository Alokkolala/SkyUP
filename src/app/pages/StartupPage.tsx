import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
    ArrowLeft,
    Globe,
    MapPin,
    ExternalLink,
    Twitter,
    Linkedin,
    Heart,
    Archive,
    CheckCircle2,
    TrendingUp,
    MessageCircle,
    Share2,
    Shield,
    Activity,
    Radar,
    ScanLine,
    Code,
    Target,
    Database,
    Cpu,
    Zap,
    Layers,
    Terminal,
    ChevronRight
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { toast } from "sonner";
import AppLayout from "@/app/components/AppLayout";
import { useSky } from "@/app/context/SkyContext";
import { useLanguage } from "@/app/context/LangContext";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { TechLogo } from "@/app/components/TechLogo";
import { getLocalizedCategory, getLocalizedStage, getLocalizedRole } from "@/utils/localization";



const CornerMarkers = () => (
    <>
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-slate-900/20 z-10" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-slate-900/20 z-10" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-slate-900/20 z-10" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-slate-900/20 z-10" />
    </>
);

const ScoreBar = ({ label, score }: { label: string, score: number }) => (
    <div className="flex flex-col gap-1">
        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500">
            <span>{label}</span>
            <span className="font-mono text-slate-900">{score}/100</span>
        </div>
        <div className="h-1.5 bg-slate-100 w-full overflow-hidden">
            <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${score}%` }} />
        </div>
    </div>
);

const TechBadge = ({ icon: Icon, label }: { icon: any, label: string }) => (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-600">
        <Icon size={12} />
        <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </div>
);

const PulseChart = () => {
    const { t } = useLanguage();

    const chartData = [
        { month: 'JAN', value: 400 },
        { month: 'FEB', value: 300 },
        { month: 'MAR', value: 550 },
        { month: 'APR', value: 480 },
        { month: 'MAY', value: 690 },
        { month: 'JUN', value: 800 },
        { month: 'JUL', value: 750 },
        { month: 'AUG', value: 920 },
        { month: 'SEP', value: 1100 },
        { month: 'OCT', value: 1050 },
        { month: 'NOV', value: 1300 },
        { month: 'DEC', value: 1450 },
    ];

    return (
        <div className="h-16 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <Tooltip
                        contentStyle={{ borderRadius: '0px', border: '1px solid #e2e8f0', backgroundColor: '#fff', boxShadow: 'none' }}
                        itemStyle={{ color: '#0f172a', fontWeight: 'bold', fontFamily: 'monospace', fontSize: '10px' }}
                        cursor={{ stroke: '#94a3b8', strokeWidth: 1, strokeDasharray: '3 3' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#2563eb"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                        activeDot={{ r: 4, fill: '#2563eb' }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

const FounderCard = ({ founder }: { founder: { name: string, role: string, image: string, prev?: string } }) => {
    const { t } = useLanguage();

    const displayRole = getLocalizedRole(founder.role, t);
    const displayName = founder.name === "Confidential" ? t("startup.confidential") : founder.name;

    return (
        <div className="flex items-start gap-4 p-4 bg-white/60 rounded-none border border-blue-100 shadow-sm backdrop-blur-sm group hover:border-blue-400 transition-colors">
            <div className="w-12 h-12 rounded-none overflow-hidden shrink-0 ring-1 ring-blue-100 shadow-sm">
                <ImageWithFallback src={founder.image} alt={displayName} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
            </div>
            <div>
                <h4 className="font-black text-slate-900 text-sm uppercase tracking-wide">{displayName}</h4>
                <div className="text-[10px] text-blue-600 font-bold mb-2 uppercase tracking-wide">{displayRole}</div>
                <p className="text-xs text-slate-500 leading-relaxed font-mono">
                    {founder.prev ? `${t("startup.prev")} ${founder.prev}` : t("startup.expert")}
                </p>
                <div className="flex gap-2 mt-3">
                    <Twitter size={14} className="text-slate-400 hover:text-blue-500 cursor-pointer transition-colors" />
                    <Linkedin size={14} className="text-slate-400 hover:text-blue-500 cursor-pointer transition-colors" />
                </div>
            </div>
        </div>
    );
};

export default function StartupPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useLanguage();
    const { projects, portfolio, addToPortfolio, removeFromPortfolio } = useSky();

    const project = projects.find(p => p.id === id);
    const isAcquired = portfolio.some(p => p.id === id);

    if (!project) return null;

    const defaultFounder = {
        name: t("startup.confidential"),
        role: t("startup.founder"),
        bio: t("startup.bio.protected"),
        image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&q=80"
    };


    const isAerodyne = project.name === "AeroDyne";
    const heroImage = isAerodyne
        ? "https://images.unsplash.com/photo-1757206637636-d7af11d74648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwaHlwZXJzb25pYyUyMGRyb25lJTIwaW4lMjBmbGlnaHQlMjBhYm92ZSUyMGNsb3Vkc3xlbnwxfHx8fDE3Njg2Njc0Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
        : (project.coverImage || project.image);

    const mockSentiment = [
        { user: "@tech_insider", text: t("startup.sentiment.1") },
        { user: "@ui_guru", text: t("startup.sentiment.2") },
        { user: "@vc_fund", text: t("startup.sentiment.3") }
    ];

    const longDesc = project.longDescription || project.description || t("discovery.empty.desc");
    const techStack = project.techStack || [t("startup.stealth")];
    const gallery = project.gallery || (project.image ? [project.image] : []);
    const team = project.team || [defaultFounder];
    const location = project.location || t("startup.global");
    const website = project.website || "#";

    const handleToggleAcquire = () => {
        if (isAcquired) {
            removeFromPortfolio(project.id);
        } else {
            addToPortfolio(project);
        }
    };

    return (
        <AppLayout title={project.name} hideHeader={true}>
            <div className="min-h-screen bg-white text-slate-900 pb-24 relative overflow-hidden">

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative w-full h-[75vh] overflow-hidden bg-slate-900"
                >
                    <div className="absolute inset-0 z-0">
                        <ImageWithFallback
                            src={heroImage}
                            alt="Hero"
                            className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                        <div
                            className="absolute inset-0 pointer-events-none opacity-10"
                            style={{
                                backgroundImage: `
                            linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px), 
                            linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)
                        `,
                                backgroundSize: '60px 60px'
                            }}
                        />
                    </div>

                    <div className="absolute top-6 left-6 z-50">
                        <button
                            onClick={() => navigate(-1)}
                            className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md rounded-none text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-slate-900 hover:bg-white transition-all border border-blue-100 shadow-sm"
                        >
                            <ArrowLeft size={16} /> {t("startup.abort")}
                        </button>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-7xl mx-auto z-10">
                        <motion.div
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 shadow-sm">
                                    <Activity size={12} className="text-emerald-400" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">{t("startup.active")}</span>
                                </div>
                                <span className="flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md text-[10px] font-bold uppercase tracking-wide text-slate-300 border border-white/20">
                                    <MapPin size={12} /> {location}
                                </span>
                            </div>

                            <div className="flex items-center gap-6 mb-4">
                                <TechLogo seed={project.name} size={64} className="shadow-xl bg-white/10 backdrop-blur-md border border-white/20 text-white" />
                                <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white drop-shadow-lg uppercase leading-[0.85]">
                                    {project.name}
                                </h1>
                            </div>

                            <div className="flex items-center gap-4 max-w-3xl mt-6 border-l-4 border-blue-500 pl-6 bg-gradient-to-r from-blue-900/40 to-transparent py-4 backdrop-blur-sm">
                                <p className="text-lg md:text-xl text-blue-100 font-mono leading-relaxed max-w-2xl">

                                </p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                <div className="max-w-7xl mx-auto px-6 md:px-12 -mt-20 relative z-20">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                        <div className="lg:col-span-8 space-y-12">

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white border border-slate-200 p-10 relative overflow-hidden shadow-sm"
                            >
                                <CornerMarkers />
                                <div className="flex items-center gap-2 mb-8 border-b border-slate-100 pb-4">
                                    <ScanLine size={16} className="text-blue-600" />
                                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t("startup.intel")}</h3>
                                </div>

                                {isAerodyne ? (
                                    <div className="space-y-8">
                                        <div>
                                            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full" /> Problem
                                            </h4>
                                            <p className="text-lg text-slate-800 font-sans leading-relaxed">
                                                Current air cargo logistics are bottlenecked by airport congestion, high fuel costs, and pilot shortages. Standard delivery takes <span className="font-bold bg-red-50 text-red-600 px-1">72+ hours</span> for international freight.
                                            </p>
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Solution
                                            </h4>
                                            <p className="text-lg text-slate-800 font-sans leading-relaxed">
                                                Autonomous hypersonic drone fleets capable of Mach 5 speeds. We deliver payloads <span className="font-bold bg-blue-50 text-blue-600 px-1">under 3 hours</span> globally at 40% of the cost of traditional air freight.
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-xl md:text-2xl font-light leading-relaxed text-slate-800 indent-8 font-sans">
                                        {longDesc}
                                    </p>
                                )}

                                <div className="mt-10 pt-6 border-t border-slate-100">
                                    <h4 className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-4">Tech Stack</h4>
                                    <div className="flex flex-wrap gap-3">
                                        <TechBadge icon={Terminal} label="Python" />
                                        <TechBadge icon={Cpu} label="C++" />
                                        <TechBadge icon={Database} label="TensorFlow" />
                                        <TechBadge icon={Code} label="React" />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white/90 backdrop-blur-xl border border-blue-100 p-8 rounded-none shadow-xl shadow-blue-100/50"
                            >
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-900 flex items-center gap-2 uppercase tracking-tight">
                                            {t("startup.velocity")} <TrendingUp className="text-blue-500" />
                                        </h3>
                                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wide mt-1">{t("startup.metrics")}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-black text-slate-900 font-mono tracking-tighter">SC {(project.valuation).toLocaleString()}</div>
                                        <div className="text-blue-600 font-bold text-xs uppercase tracking-wide bg-blue-50 px-2 py-1 rounded-sm border border-blue-100 inline-block mt-1">+24.5%</div>
                                    </div>
                                </div>
                                <PulseChart />
                            </motion.div>

                            {gallery.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="flex items-center gap-2 mb-6">
                                        <Radar size={16} className="text-indigo-500" />
                                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t("startup.visual")}</h3>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        {gallery.map((img, i) => (
                                            <div key={i} className={`rounded-none overflow-hidden shadow-sm border border-slate-200 group relative ${i === 0 && gallery.length === 3 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'}`}>
                                                <ImageWithFallback src={img} alt="Gallery" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
                                                <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-400/50 transition-colors pointer-events-none" />
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                        </div>

                        <div className="lg:col-span-4 space-y-8">

                            <div className="sticky top-24 space-y-6">
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="bg-white p-6 shadow-xl border border-blue-100 relative"
                                >
                                    <CornerMarkers />

                                    <div className="flex gap-4 mb-8">
                                        <button
                                            onClick={handleToggleAcquire}
                                            className={`flex-1 py-4 rounded-none font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all border shadow-lg hover:shadow-xl active:translate-y-0.5 ${isAcquired
                                                ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                                                : 'bg-emerald-500 text-white hover:bg-emerald-600 border-transparent'
                                                }`}
                                        >
                                            {isAcquired ? <CheckCircle2 size={16} /> : <Target size={16} />}
                                            {isAcquired ? "ADDED TO PORTFOLIO" : "INVEST / START DEAL"}
                                        </button>
                                        <button className="p-4 rounded-none border border-slate-200 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors bg-white">
                                            <Share2 size={18} />
                                        </button>
                                    </div>

                                    <div className="space-y-6 font-mono text-xs">
                                        <div className="flex justify-between py-3 border-b border-slate-100">
                                            <span className="text-slate-400 font-bold uppercase tracking-wide">{t("startup.founded")}</span>
                                            <span className="font-bold text-slate-900">{project.founded}</span>
                                        </div>
                                        <div className="flex justify-between py-3 border-b border-slate-100">
                                            <span className="text-slate-400 font-bold uppercase tracking-wide">{t("startup.stage")}</span>
                                            <span className="font-bold text-slate-900 uppercase">{getLocalizedStage(project.stage, t)}</span>
                                        </div>

                                        <div className="flex justify-between py-3 border-b border-slate-100 bg-blue-50/50 -mx-6 px-6">
                                            <span className="text-blue-600 font-black uppercase tracking-wide flex items-center gap-2">
                                                <Target size={12} /> Target Ask
                                            </span>
                                            <span className="font-black text-slate-900 text-sm">$2.0M</span>
                                        </div>
                                        <div className="flex justify-between py-3 border-b border-slate-100 -mx-6 px-6">
                                            <span className="text-slate-400 font-bold uppercase tracking-wide">Valuation</span>
                                            <span className="font-bold text-slate-900">${(project.valuation / 1000000).toFixed(1)}M</span>
                                        </div>

                                        <div className="pt-4 space-y-4">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Activity size={12} className="text-blue-500" />
                                                <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Quality Index: {project.qualityScore}</span>
                                            </div>
                                            <ScoreBar label="Code Quality" score={98} />
                                            <ScoreBar label="Market Size" score={85} />
                                            <ScoreBar label="Team Score" score={90} />
                                        </div>
                                    </div>

                                    {website && (
                                        <a
                                            href={`https://${website}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-8 flex items-center justify-center gap-2 w-full py-3 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-900 font-bold uppercase tracking-widest rounded-none transition-colors text-xs border border-slate-200 group"
                                        >
                                            {t("startup.comms")} <ExternalLink size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                        </a>
                                    )}
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <div className="flex items-center gap-2 mb-4">
                                        <Shield size={14} className="text-blue-600" />
                                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t("startup.team")}</h3>
                                    </div>
                                    <div className="space-y-3">
                                        {team.map((member, i) => (
                                            <FounderCard key={i} founder={member} />
                                        ))}
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <div className="flex items-center gap-2 mb-4">
                                        <MessageCircle size={14} className="text-purple-500" />
                                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t("startup.chatter")}</h3>
                                    </div>

                                    <div className="space-y-3">
                                        {mockSentiment.map((s, i) => (
                                            <div key={i} className="bg-white/40 p-4 rounded-none border border-blue-100 text-sm text-slate-500 shadow-sm">
                                                <div className="flex items-start gap-2">
                                                    <div className="mt-1 w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse" />
                                                    <p className="italic font-mono text-xs leading-relaxed text-slate-600">"{s.text}"</p>
                                                </div>
                                                <div className="text-[9px] font-black text-slate-400 uppercase tracking-wide mt-2 text-right">{s.user}</div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </AppLayout>
    );
}
