import React, { useState, useEffect, useMemo } from "react";
import { motion, useScroll, useTransform, useMotionValue } from "motion/react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/app/components/AppLayout";
import { useLanguage } from "@/app/context/LangContext";
import {
    TrendingUp,
    Crosshair,
    Zap,
    Rocket,
    MessageSquare,
    Cloud as CloudIcon,
    BrainCircuit,
    Wind,
    Cpu,
    Dna,
    Star,
    Droplets,
    Globe,
    Activity,
    Aperture,
    Box,
    ArrowUpRight,
    Wifi
} from "lucide-react";


const STANDARD_CLOUDS = {
    A: {
        width: '260px', height: '70px',
        humps: [
            { s: '120px', x: '40px', y: '-55px' },
            { s: '100px', x: '140px', y: '-45px' },
        ]
    },
    B: {
        width: '260px', height: '70px',
        humps: [
            { s: '110px', x: '15px', y: '-45px' },
            { s: '130px', x: '90px', y: '-60px' },
        ]
    }
};

const getCompanyIcon = (name: string) => {
    if (name.includes('Nebula') || name.includes('AI')) return <BrainCircuit className="text-purple-600" size={24} />;
    if (name.includes('Aero') || name.includes('Sky')) return <Wind className="text-sky-600" size={24} />;
    if (name.includes('Quantum')) return <Cpu className="text-indigo-600" size={24} />;
    if (name.includes('Bio')) return <Dna className="text-emerald-600" size={24} />;
    if (name.includes('Stellar') || name.includes('Star')) return <Star className="text-yellow-500" size={24} />;
    if (name.includes('Deep') || name.includes('Aqua')) return <Droplets className="text-blue-600" size={24} />;
    if (name.includes('Orbital')) return <Globe className="text-blue-500" size={24} />;
    if (name.includes('Flux')) return <Activity className="text-orange-500" size={24} />;
    if (name.includes('Void')) return <Aperture className="text-slate-600" size={24} />;
    if (name.includes('High')) return <CloudIcon className="text-sky-500" size={24} />;
    return <Box className="text-slate-500" size={24} />;
};

const OrbitalRing = ({ size, speed, opacity, border = "border-dashed", reverse = false }: { size: number, speed: number, opacity: number, border?: string, reverse?: boolean }) => (
    <motion.div
        className={`absolute top-1/2 left-1/2 rounded-full border border-white pointer-events-none z-0 ${border}`}
        style={{ width: size, height: size, x: "-50%", y: "-50%", opacity: opacity, willChange: "transform" }}
        animate={{ rotate: reverse ? -360 : 360 }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
    />
);

const FloatingParticle = ({ delay, duration, x }: { delay: number, duration: number, x: string }) => (
    <motion.div
        className="absolute bottom-0 w-px bg-gradient-to-t from-transparent via-white to-transparent opacity-40 z-0"
        style={{ left: x, height: '20%', willChange: "transform, opacity" }}
        animate={{ y: ['0vh', '-120vh'], opacity: [0, 0.5, 0] }}
        transition={{ duration: duration, repeat: Infinity, ease: "linear", delay: delay }}
    />
);

const SatelliteObject = () => (
    <motion.div
        className="absolute top-1/4 -left-10 z-0 opacity-80"
        style={{ willChange: "transform" }}
        animate={{ x: ['0vw', '120vw'], y: ['0vh', '10vh'], rotate: 15 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
    >
        <div className="flex items-center gap-1">
            <div className="w-8 h-1 bg-white shadow-[0_0_10px_white]" />
            <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_15px_white] flex items-center justify-center">
                <div className="w-1 h-1 bg-blue-500 rounded-full animate-ping" />
            </div>
            <div className="w-8 h-1 bg-white shadow-[0_0_10px_white]" />
        </div>
    </motion.div>
);

const FlatVectorCloud = ({ rank, data, onClick, delay, mouseX, mouseY }: { rank: number, data: any, onClick: () => void, delay: number, mouseX: any, mouseY: any }) => {
    let scale = 1.0;
    let zIndex = 30;
    const parallaxFactor = rank <= 3 ? 30 : 10;
    const x = useTransform(mouseX, [0, window.innerWidth], [parallaxFactor, -parallaxFactor]);
    const y = useTransform(mouseY, [0, window.innerHeight], [parallaxFactor, -parallaxFactor]);

    if (rank === 1) { scale = 1.5; zIndex = 50; }
    else if (rank <= 3) { scale = 1.3; zIndex = 40; }
    else if (rank <= 7) { scale = 1.1; zIndex = 30; }
    else { scale = 0.9; zIndex = 20; }

    const config = rank % 2 !== 0 ? STANDARD_CLOUDS.A : STANDARD_CLOUDS.B;
    const isThunder = rank === 1;

    const humps = useMemo(() => config.humps.map((h, i) => (
        <div key={i} className={`absolute rounded-full z-10 backdrop-blur-md border-t border-l border-r ${isThunder ? 'bg-white/95 border-white' : 'bg-white/80 border-white/50'}`}
            style={{ width: h.s, height: h.s, left: h.x, top: h.y }}
        />
    )), [config, isThunder]);

    return (
        <motion.div className={`absolute ${zIndex} cursor-pointer group`} style={{ left: data.x, top: data.y, x, y, willChange: "transform" }}
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: delay * 0.1 }} onClick={onClick}
        >
            <motion.div className="relative" style={{ transform: `scale(${scale})` }} animate={{ y: [0, -8, 0] }} transition={{ y: { duration: 4 + (rank % 3), repeat: Infinity, ease: "easeInOut", delay: delay } }}>
                <div className="absolute top-1/2 left-1/2 w-px h-[100vh] bg-gradient-to-b from-white/40 to-transparent -z-10 transform -translate-x-1/2 pointer-events-none" />
                <div className="relative">
                    <div className={`relative z-20 flex items-center justify-between pr-3 pl-2 backdrop-blur-md border ${isThunder ? 'bg-white/95 border-white shadow-xl' : 'bg-white/80 border-white/50 shadow-lg'}`}
                        style={{ width: config.width, height: config.height, borderRadius: '60px' }}
                    >
                        <div className="flex items-center gap-3 px-3 py-2 w-[65%]">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isThunder ? 'bg-blue-50 text-blue-600' : 'bg-slate-100/50 text-slate-500'}`}>
                                {getCompanyIcon(data.name)}
                            </div>
                            <div className="flex flex-col justify-center min-w-0">
                                <h3 className="font-black text-slate-900 uppercase tracking-tight text-sm truncate">{data.name}</h3>
                                <span className={`font-bold text-[9px] uppercase tracking-widest ${isThunder ? 'text-blue-600' : 'text-slate-400'}`}>{data.ticker}</span>
                            </div>
                        </div>
                        <div className={`flex-shrink-0 flex items-center justify-center px-3 py-1.5 rounded-full border shadow-sm ${isThunder ? 'bg-emerald-500 text-white border-emerald-400' : 'bg-white text-emerald-600 border-slate-100'}`}>
                            <Zap size={10} className="fill-current mr-1" />
                            <span className="text-[10px] font-black">{data.change}</span>
                        </div>
                    </div>
                    {humps}
                </div>
            </motion.div>
        </motion.div>
    );
};

const TOP_10 = [
    { id: '1', name: 'Nebula AI', ticker: 'NEB', change: '+24%', x: '42%', y: '25%' },
    { id: '2', name: 'AeroFlow', ticker: 'AERO', change: '+18%', x: '15%', y: '35%' },
    { id: '3', name: 'Quantum', ticker: 'QNTM', change: '+15%', x: '70%', y: '38%' },
    { id: '4', name: 'BioSynth', ticker: 'BIO', change: '+12%', x: '35%', y: '48%' },
    { id: '5', name: 'Stellar', ticker: 'STAR', change: '+9%', x: '60%', y: '55%' },
    { id: '6', name: 'DeepSea', ticker: 'DEEP', change: '+8%', x: '10%', y: '62%' },
    { id: '7', name: 'Orbital', ticker: 'ORB', change: '+7%', x: '80%', y: '68%' },
    { id: '8', name: 'Flux', ticker: 'FLUX', change: '+5%', x: '25%', y: '78%' },
    { id: '9', name: 'Void', ticker: 'VOID', change: '+4%', x: '50%', y: '86%' },
    { id: '10', name: 'SkyHigh', ticker: 'SKY', change: '+2%', x: '75%', y: '95%' },
];

const WORLD_RANKING = [
    { name: 'CyberDyne', ticker: 'CYB', price: 'SC 420.50', change: '1.2%', isUp: true },
    { name: 'HyperLoop', ticker: 'HYP', price: 'SC 89.20', change: '0.8%', isUp: false },
    { name: 'NanoTech', ticker: 'NANO', price: 'SC 12.40', change: '5.4%', isUp: true },
    { name: 'Solaris', ticker: 'SOL', price: 'SC 230.00', change: '2.1%', isUp: true },
    { name: 'GigaFactory', ticker: 'GIGA', price: 'SC 1,200', change: '0.5%', isUp: true },
    { name: 'NeuroLink', ticker: 'NEURO', price: 'SC 45.00', change: '12%', isUp: true },
    { name: 'BlueOrigin', ticker: 'BLUE', price: 'SC 88.00', change: '3.2%', isUp: false },
    { name: 'StarLink', ticker: 'STAR', price: 'SC 55.00', change: '4.5%', isUp: true },
];

export default function MarketPage() {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => { mouseX.set(e.clientX); mouseY.set(e.clientY); };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <AppLayout title={t("market.title")} subtitle={t("market.subtitle")} hideHeader={false} fullWidth={true}>
            <div className="w-full min-h-screen bg-slate-50 relative font-sans selection:bg-blue-200 selection:text-slate-900 overflow-hidden">
                <div className="relative w-full h-[140vh] overflow-hidden bg-gradient-to-b from-[#020617] via-[#0ea5e9] to-white">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
                    <motion.div className="absolute -top-[20%] -left-[20%] w-[140%] h-[80%] rounded-full bg-blue-500 opacity-20 mix-blend-screen" style={{ filter: "blur(60px)", willChange: "transform" }} animate={{ rotate: 360, scale: [1, 1.05, 1] }} transition={{ duration: 90, repeat: Infinity, ease: "linear" }} />
                    <OrbitalRing size={800} speed={120} opacity={0.05} />
                    <OrbitalRing size={1200} speed={180} opacity={0.03} reverse />
                    <SatelliteObject />
                    <div className="absolute inset-0 z-20">
                        {TOP_10.map((item, i) => (
                            <FlatVectorCloud key={item.id} rank={i + 1} data={item} onClick={() => navigate(`/startup/${item.id}`)} delay={i * 0.15} mouseX={mouseX} mouseY={mouseY} />
                        ))}
                    </div>
                </div>

                <div className="relative z-30 bg-white/80 backdrop-blur-md border-y border-white/50 overflow-hidden py-3 shadow-sm -mt-20">
                    <motion.div className="flex items-center gap-16 whitespace-nowrap" style={{ willChange: "transform" }} animate={{ x: [0, -2000] }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }}>
                        {[...WORLD_RANKING, ...WORLD_RANKING, ...WORLD_RANKING].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 text-xs font-mono">
                                <span className="font-black text-slate-900">{item.ticker}</span>
                                <span className="text-slate-600">{item.price}</span>
                                <span className={`font-bold ${item.isUp ? 'text-emerald-600' : 'text-red-500'} flex items-center`}>{item.isUp ? <ArrowUpRight size={10} /> : <ArrowUpRight size={10} className="rotate-180" />}{item.change}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <div className="relative z-30 bg-white py-24 px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex items-center gap-4 mb-16">
                            <div className="bg-blue-50 p-4 rounded-full border border-blue-100 shadow-sm animate-pulse"><TrendingUp size={32} className="text-blue-600" /></div>
                            <div>
                                <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">{t("market.uplink")}</h2>
                                <p className="text-slate-500 font-mono text-sm uppercase flex items-center gap-2"><span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />{t("market.telemetry")}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="p-8 border border-slate-100 shadow-xl bg-gradient-to-br from-white to-slate-50 relative overflow-hidden group">
                                <Rocket className="absolute top-0 right-0 p-4 opacity-10" size={64} />
                                <h3 className="text-lg font-black text-slate-900 uppercase mb-4">{t("market.leaders")}</h3>
                                <ul className="space-y-4">
                                    {['Velocity X', 'GreenGen', 'MindMeld'].map((n, i) => (
                                        <li key={i} className="flex justify-between items-center pb-4 border-b border-slate-100 last:border-0">
                                            <span className="font-bold text-slate-700">{n}</span>
                                            <span className="font-mono text-emerald-600 font-bold">+{140 - (i * 30)}%</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-8 border border-slate-100 shadow-xl bg-gradient-to-br from-white to-slate-50 relative overflow-hidden group">
                                <Crosshair className="absolute top-0 right-0 p-4 opacity-10" size={64} />
                                <h3 className="text-lg font-black text-slate-900 uppercase mb-4">{t("market.watch")}</h3>
                                <ul className="space-y-4">
                                    {['AquaFarm', 'SpaceMining', 'CryoSleep'].map((n, i) => (
                                        <li key={i} className="flex justify-between items-center pb-4 border-b border-slate-100 last:border-0">
                                            <span className="font-bold text-slate-700">{n}</span>
                                            <span className="text-[10px] px-2 py-1 bg-blue-50 text-blue-600 font-bold uppercase">{i === 0 ? t("market.undervalued") : t("market.volatile")}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-8 border border-slate-100 shadow-xl bg-gradient-to-br from-white to-slate-50 relative overflow-hidden group">
                                <MessageSquare className="absolute top-0 right-0 p-4 opacity-10" size={64} />
                                <h3 className="text-lg font-black text-slate-900 uppercase mb-4">{t("market.signal")}</h3>
                                <ul className="space-y-4">
                                    {['VoidWalker', 'NeoSynth', 'CyberCore'].map((n, i) => (
                                        <li key={i} className="flex justify-between items-center pb-4 border-b border-slate-100 last:border-0">
                                            <span className="font-bold text-slate-700">{n}</span>
                                            <div className="flex items-center gap-2"><Wifi size={12} className="text-purple-500 animate-pulse" /><span className="font-mono text-purple-600 font-bold">{12 - i}k</span></div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
