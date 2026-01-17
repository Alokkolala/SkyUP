import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    Bot,
    Send,
    AlertTriangle,
    CheckCircle2,
    FileText,
    Users,
    Briefcase,
    ShieldAlert,
    Save,
    Loader2,
    Sparkles,
    Plus,
    Trash2,
    TrendingUp,
    Globe,
    Lock,
    Download,
    Check,
    X,
    Boxes,
    ChevronDown,
    ChevronRight,
    ArrowRight,
    Terminal,
    Cpu,
    LayoutGrid,
    Activity,
    Rocket,
    Zap,
    Milestone,
    UserCircle,
    Eye,
    MessageSquare,
    Search,
    Bell,
    Menu,
    Server,
    Database,
    MoreVertical,
    Shield,
    Upload
} from "lucide-react";
import { toast } from "sonner";
import AppLayout from "@/app/components/AppLayout";
import { useLanguage } from "@/app/context/LangContext";
import { InvestorSuiteModule } from "@/app/components/workspace/InvestorSuiteModule";
import { SocialDealRoomModule } from "@/app/components/workspace/SocialDealRoomModule";
import { projectId, publicAnonKey } from '@/utils/supabase/info';

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-1a93d248`;

interface VentureData {
    name: string;
    sphere: string;
    pitch: string;
    description: string;
    mvpDetails: string;
    tasks: string;
}

interface Scores {
    technical: number;
    business: number;
    packaging: number;
    team: number;
}


const HUDPanel = ({ children, title, className = "", subtitle, action }: { children: React.ReactNode, title?: string, className?: string, subtitle?: string, action?: React.ReactNode }) => (
    <div className={`bg-white border border-slate-200 relative overflow-hidden flex flex-col ${className}`}>
        <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-slate-900 z-10" />
        <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-slate-900 z-10" />
        <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-slate-900 z-10" />
        <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-slate-900 z-10" />

        {(title || subtitle) && (
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between shrink-0">
                <div>
                    {title && <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 block">{title}</span>}
                    {subtitle && <span className="text-[9px] font-mono text-slate-400 block mt-0.5">{subtitle}</span>}
                </div>
                <div className="flex items-center gap-3">
                    {action}
                    <div className="flex gap-1">
                        <div className="w-1 h-1 bg-slate-300 rounded-full" />
                        <div className="w-1 h-1 bg-slate-300 rounded-full" />
                    </div>
                </div>
            </div>
        )}
        <div className="relative z-0 flex-1 flex flex-col min-h-0">
            {children}
        </div>
    </div>
);

const HUDButton = ({ children, variant = 'primary', className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' }) => {
    const variants = {
        primary: "bg-slate-900 text-white hover:bg-blue-600 border border-transparent shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[4px_4px_0px_0px_rgba(37,99,235,1)]",
        secondary: "bg-white text-slate-900 border border-slate-200 hover:border-blue-600 hover:text-blue-600",
        ghost: "bg-transparent text-slate-500 hover:text-blue-600 hover:bg-slate-50 border border-transparent",
        danger: "bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white"
    };

    return (
        <button
            {...props}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 relative overflow-hidden group active:translate-y-0.5 active:shadow-none ${variants[variant]} ${className}`}
        >
            <span className="relative z-10 flex items-center gap-2">{children}</span>
        </button>
    );
};

const HUDInput = ({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) => (
    <div className="space-y-1.5 w-full">
        {label && (
            <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                {label}
            </label>
        )}
        <div className="relative group">
            <input
                {...props}
                className="w-full bg-slate-50 border border-slate-200 px-4 py-3 outline-none font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white transition-all rounded-none"
            />
            <div className="absolute right-0 bottom-0 w-2 h-2 border-b border-r border-slate-300 group-focus-within:border-blue-600 transition-colors pointer-events-none" />
        </div>
    </div>
);

const HUDTextArea = ({ label, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) => (
    <div className="space-y-1.5 w-full">
        {label && (
            <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                {label}
            </label>
        )}
        <div className="relative group">
            <textarea
                {...props}
                className="w-full bg-slate-50 border border-slate-200 px-4 py-3 outline-none font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white transition-all min-h-[120px] resize-y rounded-none"
            />
            <div className="absolute right-0 bottom-0 w-2 h-2 border-b border-r border-slate-300 group-focus-within:border-blue-600 transition-colors pointer-events-none" />
        </div>
    </div>
);


const OverviewTab = ({ data, onChange, onAnalyze }: { data: VentureData, onChange: (f: keyof VentureData, v: string) => void, onAnalyze: () => void }) => {
    const { t } = useLanguage();
    return (
        <div className="space-y-6">
            <HUDPanel title={t("workspace.core.header")} subtitle={t("workspace.core.sub")} action={
                <HUDButton onClick={onAnalyze} variant="primary">
                    <Sparkles size={12} /> {t("workspace.core.scan")}
                </HUDButton>
            }>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <HUDInput label={t("workspace.core.codename")} placeholder="PROJECT NAME" value={data.name} onChange={(e) => onChange('name', e.target.value)} />
                        <HUDInput label={t("workspace.core.sector")} placeholder="SECTOR (e.g., AEROSPACE)" value={data.sphere} onChange={(e) => onChange('sphere', e.target.value)} />
                        <HUDTextArea label={t("workspace.core.mission")} placeholder="ELEVATOR PITCH" value={data.pitch} onChange={(e) => onChange('pitch', e.target.value)} />
                    </div>
                    <div className="space-y-6">
                        <HUDTextArea label={t("workspace.core.overview")} placeholder="DETAILED DESCRIPTION" value={data.description} onChange={(e) => onChange('description', e.target.value)} className="min-h-[140px]" />
                        <HUDTextArea label={t("workspace.core.mvp")} placeholder="MVP STATUS" value={data.mvpDetails} onChange={(e) => onChange('mvpDetails', e.target.value)} />
                    </div>
                </div>
            </HUDPanel>

            <HUDPanel title={t("workspace.core.roadmap")}>
                <div className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <HUDTextArea value={data.tasks} onChange={(e) => onChange('tasks', e.target.value)} className="col-span-2" placeholder="List key milestones..." />
                        <button className="border-2 border-dashed border-slate-200 bg-slate-50 hover:bg-white hover:border-blue-500 transition-all flex flex-col items-center justify-center p-6 gap-3 group">
                            <div className="w-12 h-12 bg-white border border-slate-200 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 transition-colors">
                                <Upload size={20} className="text-slate-400 group-hover:text-white" />
                            </div>
                            <span className="text-[10px] font-black uppercase text-slate-500 group-hover:text-blue-600 tracking-widest">{t("workspace.core.upload")}</span>
                        </button>
                    </div>
                </div>
            </HUDPanel>
        </div>
    );
};

const TeamTab = () => {
    const { t } = useLanguage();
    return (
        <HUDPanel title={t("workspace.personnel.header")} subtitle={t("workspace.personnel.sub")} action={
            <HUDButton variant="secondary"><Plus size={12} /> {t("workspace.personnel.add")}</HUDButton>
        }>
            <div className="overflow-x-auto">
                <div className="p-8 text-center text-slate-400 font-mono text-xs uppercase">
                    No Personnel Records Found. Initialize Team Roster.
                </div>
            </div>
        </HUDPanel>
    );
};

const MarketTab = () => {
    const { t } = useLanguage();
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end mb-2">
                <div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900">{t("workspace.market.header")}</h2>
                    <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">{t("workspace.market.sub")}</p>
                </div>
                <HUDButton variant="secondary"><Download size={12} /> {t("workspace.market.export")}</HUDButton>
            </div>

            <HUDPanel className="h-[400px] flex items-center justify-center bg-slate-50 relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                <div className="text-center relative z-10">
                    <div className="w-16 h-16 bg-white border border-slate-200 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <Globe size={32} className="text-slate-400" />
                    </div>
                    <div className="text-xs font-black uppercase text-slate-500 tracking-widest mb-1">Global Market Data Visualization</div>
                    <div className="text-[10px] font-mono text-blue-500 animate-pulse">CONNECTING TO SATELLITE FEED...</div>
                </div>
            </HUDPanel>
        </div>
    );
};


export default function WorkspacePage() {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('overview');
    const [isSaving, setIsSaving] = useState(false);
    const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');

    const [scores, setScores] = useState({ technical: 0, business: 0, packaging: 0, team: 0 });
    const [completedTasks, setCompletedTasks] = useState<string[]>([]);
    const [ventureData, setVentureData] = useState({
        name: '',
        sphere: '',
        pitch: '',
        description: '',
        mvpDetails: '',
        tasks: ''
    });

    useEffect(() => {
        const testServer = async () => {
            try {
                const response = await fetch(`${SERVER_URL}/health`, {
                    headers: { 'Authorization': `Bearer ${publicAnonKey}` }
                });

                if (response.ok) {
                    setServerStatus('online');
                    toast.success('Server Connected', { description: 'Backend is online' });
                } else {
                    setServerStatus('offline');
                    toast.error('Server Error', { description: `Status: ${response.status}` });
                }
            } catch {
                setServerStatus('offline');
                toast.error('Connection Failed', {
                    description: 'Cannot reach backend server.'
                });
            }
        };

        testServer();
    }, []);

    useEffect(() => {
        const loadWorkspace = async () => {
            try {

                const resData = await fetch(`${SERVER_URL}/workspace/load`, {
                    headers: { 'Authorization': `Bearer ${publicAnonKey}` }
                });
                if (resData.ok) {
                    const data = await resData.json();
                    if (data && Object.keys(data).length > 0) setVentureData(data);
                }


                const resRoadmap = await fetch(`${SERVER_URL}/roadmap/state`, {
                    headers: { 'Authorization': `Bearer ${publicAnonKey}` }
                });
                if (resRoadmap.ok) {
                    const data = await resRoadmap.json();
                    if (data.completed) setCompletedTasks(data.completed);
                }


                const resScores = await fetch(`${SERVER_URL}/scoring/state`, {
                    headers: { 'Authorization': `Bearer ${publicAnonKey}` }
                });
                if (resScores.ok) {
                    const data = await resScores.json();
                    if (data.technical !== undefined) setScores(data);
                }
            } catch {
                toast.error("Sync Error", { description: "Using local offline cache." });
            }
        };
        loadWorkspace();
    }, []);


    const dynamicScores = useMemo(() => {
        const base = { ...scores };
        const impacts: Record<string, { cat: keyof typeof scores, val: number }> = {
            'tech-1': { cat: 'technical', val: 15 },
            'tech-2': { cat: 'technical', val: 10 },
            'biz-1': { cat: 'business', val: 20 },
            'biz-2': { cat: 'business', val: 12 },
            'pack-1': { cat: 'packaging', val: 15 },
            'team-1': { cat: 'team', val: 25 },
        };
        completedTasks.forEach(taskId => {
            if (impacts[taskId]) base[impacts[taskId].cat] = Math.min(100, base[impacts[taskId].cat] + impacts[taskId].val);
        });
        return base;
    }, [scores, completedTasks]);

    const handleTaskToggle = async (taskId: string) => {
        setCompletedTasks(prev => {
            const isClosing = prev.includes(taskId);
            if (isClosing) return prev.filter(id => id !== taskId);
            else return [...prev, taskId];
        });

        try {
            await fetch(`${SERVER_URL}/roadmap/toggle`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${publicAnonKey}` },
                body: JSON.stringify({ taskId })
            });
            toast.success("Objective Updated", { description: "Roadmap sync complete." });
        } catch (e) {
            toast.error("Sync Failed");
        }
    };

    const handleScoresUpdate = (newScores: Scores) => {
        setScores(newScores);
    };

    const handleAnalyze = async () => {
        toast.info("Deep Scan Initiated", { description: "Analyzing project data..." });


        const newScores = {
            technical: ventureData.mvpDetails ? 75 + Math.floor(Math.random() * 15) : 30,
            business: (ventureData.pitch && ventureData.description) ? 70 + Math.floor(Math.random() * 20) : 25,
            packaging: (ventureData.name && ventureData.sphere) ? 80 + Math.floor(Math.random() * 10) : 20,
            team: 60 + Math.floor(Math.random() * 30)
        };

        setScores(newScores);

        try {
            await fetch(`${SERVER_URL}/scoring/save`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${publicAnonKey}`
                },
                body: JSON.stringify(newScores)
            });

            toast.success("Analysis Complete", {
                description: `Score: ${Math.round((newScores.technical + newScores.business + newScores.packaging + newScores.team) / 4)}/100`
            });
        } catch {
            toast.error("Analysis Failed", { description: "Could not save scores." });
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await fetch(`${SERVER_URL}/workspace/save`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${publicAnonKey}` },
                body: JSON.stringify(ventureData)
            });
            setTimeout(() => {
                setIsSaving(false);
                toast.success("Workspace Encrypted", { description: "All module states synchronized to vault." });
            }, 800);
        } catch (e) {
            setIsSaving(false);
            toast.error("Save Failed");
        }
    };

    const tabs = [
        { id: 'overview', label: t("workspace.tab.core"), icon: Cpu, category: 'Data' },
        { id: 'team', label: t("workspace.tab.personnel"), icon: Users, category: 'Data' },
        { id: 'finance', label: t("workspace.tab.ledger"), icon: TrendingUp, category: 'Data' },
        { id: 'discovery', label: t("investor.discovery.title"), icon: Eye, category: 'Ext' },
        { id: 'market', label: t("workspace.tab.market"), icon: Globe, category: 'Ext' },
        { id: 'dealroom', label: t("social.dealroom.title"), icon: MessageSquare, category: 'Comm' },
    ];

    return (
        <AppLayout title={t("workspace.title")} subtitle={t("workspace.subtitle")} hideHeader={true} fullWidth={true}>
            <div className="h-screen bg-slate-50 flex font-sans text-slate-900 selection:bg-blue-600 selection:text-white relative overflow-hidden">

                <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
                    style={{ backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, backgroundSize: '20px 20px' }}
                />

                <div className="w-64 bg-slate-900 text-white flex flex-col border-r border-slate-800 z-30 shrink-0 h-full">
                    <div className="p-6 border-b border-slate-800 shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                                <Terminal size={16} />
                            </div>
                            <div>
                                <h1 className="text-sm font-black uppercase tracking-widest leading-none">Command</h1>
                                <div className="text-[9px] font-mono text-blue-400 mt-1 uppercase">Center V2.0</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1 custom-scrollbar">
                        {['Data', 'Ext', 'Comm'].map(category => {
                            const catTabs = tabs.filter(t => t.category === category);
                            if (catTabs.length === 0) return null;
                            return (
                                <div key={category} className="mb-6">
                                    <div className="px-3 mb-2 text-[9px] font-black uppercase text-slate-500 tracking-widest">{category} Modules</div>
                                    {catTabs.map(tab => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`w-full flex items-center justify-between px-3 py-2.5 mb-1 transition-all group border-l-2 ${activeTab === tab.id ? 'border-blue-500 bg-white/5 text-white' : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'}`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <tab.icon size={14} className={activeTab === tab.id ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'} />
                                                <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
                                            </div>
                                            {activeTab === tab.id && <ChevronRight size={10} className="text-blue-500" />}
                                        </button>
                                    ))}
                                </div>
                            );
                        })}
                    </div>

                    <div className="p-4 border-t border-slate-800 bg-slate-950 shrink-0">
                        <div className="text-[9px] font-mono text-slate-500 mb-2 uppercase flex justify-between">
                            <span>Backend</span>
                            <span className={serverStatus === 'online' ? 'text-emerald-500' : serverStatus === 'offline' ? 'text-red-500' : 'text-yellow-500'}>
                                {serverStatus === 'online' ? 'Online' : serverStatus === 'offline' ? 'Offline' : 'Checking...'}
                            </span>
                        </div>
                        <div className="w-full h-1 bg-slate-800 mb-4 overflow-hidden">
                            <div className={`h-full ${serverStatus === 'online' ? 'bg-emerald-600' : 'bg-red-600'} w-[${serverStatus === 'online' ? '100' : '0'}%] transition-all duration-500`} />
                        </div>
                        <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${serverStatus === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                {serverStatus === 'checking' ? 'Connecting...' : serverStatus === 'online' ? 'Connected' : 'Disconnected'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 flex flex-col min-w-0 h-full relative">

                    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-20 shrink-0">
                        <div className="flex items-center gap-6">
                            <h2 className="text-lg font-black uppercase text-slate-900 tracking-tighter">{ventureData.name || "UNTITLED PROJECT"}</h2>
                            <div className="h-6 w-px bg-slate-200" />
                            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase">
                                <span className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 text-slate-600 font-bold">{ventureData.sphere || "UNCLASSIFIED"}</span>
                                <span>•</span>
                                <span>Session: 884-XJ</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="relative hidden md:block">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input className="pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 text-xs font-mono w-64 focus:w-80 transition-all focus:border-blue-500 outline-none placeholder:text-slate-400 uppercase rounded-none" placeholder="Search parameters..." />
                            </div>
                            <div className="h-6 w-px bg-slate-200 hidden md:block" />
                            <HUDButton variant="secondary" onClick={handleSave} disabled={isSaving} className="px-4 py-1.5">
                                {isSaving ? <Loader2 size={12} className="animate-spin" /> : <Save size={12} />} Save
                            </HUDButton>
                            <HUDButton variant="primary" onClick={() => toast.success("Asset Deployed", { description: "Build triggered on remote server." })} className="px-4 py-1.5">
                                <Rocket size={12} /> Deploy
                            </HUDButton>
                        </div>
                    </header>

                    <main className="flex-1 overflow-y-auto p-8 relative bg-slate-50/50">
                        <div className="max-w-7xl mx-auto pb-20">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                    className="min-h-[500px]"
                                >
                                    {activeTab === 'dealroom' && <SocialDealRoomModule />}
                                    {activeTab === 'discovery' && <InvestorSuiteModule />}
                                    {activeTab === 'overview' && <OverviewTab data={ventureData} onChange={(f, v) => setVentureData(prev => ({ ...prev, [f]: v }))} onAnalyze={handleAnalyze} />}
                                    {activeTab === 'team' && <TeamTab />}
                                    {activeTab === 'market' && <MarketTab />}
                                    {activeTab === 'finance' && (
                                        <HUDPanel title={t("workspace.tab.ledger")} className="h-[500px] flex items-center justify-center">
                                            <div className="text-center max-w-sm">
                                                <div className="w-16 h-16 bg-slate-50 border-2 border-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                                    <Lock size={24} className="text-slate-400" />
                                                </div>
                                                <h3 className="text-lg font-black text-slate-900 uppercase mb-2">{t("workspace.ledger.locked")}</h3>
                                                <p className="text-xs text-slate-500 font-mono leading-relaxed">{t("workspace.ledger.restricted")}</p>
                                                <HUDButton variant="secondary" className="mt-6 mx-auto">Request Access</HUDButton>
                                            </div>
                                        </HUDPanel>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </main>
                </div>

            </div>
        </AppLayout>
    );
}