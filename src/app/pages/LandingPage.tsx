import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { Cloud, FloatingElement, Earth } from "@/app/components/SkyComponents";
import { ArrowRight, Rocket, BarChart3, Shield, Globe2, Terminal, Cpu, Database, Network, Server, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { TechLogo } from "@/app/components/TechLogo";
import { useLanguage } from "@/app/context/LangContext";

const CanvasStarfield = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let stars: { x: number; y: number; size: number; opacity: number; speed: number }[] = [];

        const initStars = () => {
            const count = 400;
            stars = [];
            for (let i = 0; i < count; i++) {
                stars.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: Math.random() < 0.9 ? Math.random() * 1.5 : Math.random() * 2.5,
                    opacity: Math.random(),
                    speed: Math.random() * 0.2 + 0.05
                });
            }
        };

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initStars();
        };

        window.addEventListener('resize', handleResize);
        handleResize();

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            stars.forEach(star => {
                star.opacity += (Math.random() - 0.5) * 0.05;
                if (star.opacity < 0.2) star.opacity = 0.2;
                if (star.opacity > 1) star.opacity = 1;

                star.y -= star.speed;
                if (star.y < 0) star.y = canvas.height;

                ctx.beginPath();
                ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

export default function LandingPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    const [isLaunching, setIsLaunching] = useState(false);
    const { t } = useLanguage();

    const handleLaunch = () => {
        localStorage.removeItem("sky_has_seen_guide");

        setIsLaunching(true);
        setTimeout(() => {
            navigate('/auth');
        }, 800);
    };

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 20, restDelta: 0.001 });

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        mouseX.set(x);
        mouseY.set(y);
    };

    const parallaxRotateX = useTransform(mouseY, [-1, 1], [2, -2]);
    const parallaxRotateY = useTransform(mouseX, [-1, 1], [-2, 2]);

    const backgroundColor = useTransform(
        smoothProgress,
        [0, 0.25, 0.55, 1],
        ["#f0f9ff", "#38bdf8", "#0f172a", "#000000"]
    );

    const earthY = useTransform(smoothProgress, [0, 1], ["0%", "80%"]);
    const earthScale = useTransform(smoothProgress, [0, 0.45, 1], [1.8, 0.5, 0.1]);
    const earthOpacity = useTransform(smoothProgress, [0, 0.8, 1], [1, 0.8, 0.4]);
    const earthRotate = useTransform(smoothProgress, [0, 1], [0, 45]);

    const navColor = useTransform(smoothProgress, [0, 0.2], ["rgba(12, 74, 110, 1)", "rgba(255, 255, 255, 1)"]);
    const navBg = useTransform(smoothProgress, [0, 0.1], ["rgba(255, 255, 255, 0)", "rgba(2, 132, 199, 1)"]);

    const section1Y = useTransform(smoothProgress, [0, 0.25], ["0%", "-50%"]);
    const section1Opacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);

    const section2Opacity = useTransform(smoothProgress, [0.15, 0.2, 0.4, 0.45], [0, 1, 1, 0]);
    const section2Scale = useTransform(smoothProgress, [0.15, 0.25, 0.45], [0.95, 1, 0.95]);
    const section2PointerEvents = useTransform(smoothProgress, (v) => (v > 0.15 && v < 0.45 ? 'auto' : 'none'));

    const section3Opacity = useTransform(smoothProgress, [0.45, 0.5, 0.7, 0.75], [0, 1, 1, 0]);
    const section3Y = useTransform(smoothProgress, [0.45, 0.6, 0.75], ["5%", "0%", "-5%"]);
    const section3PointerEvents = useTransform(smoothProgress, (v) => (v > 0.45 && v < 0.75 ? 'auto' : 'none'));

    const section4Opacity = useTransform(smoothProgress, [0.78, 0.85, 1], [0, 1, 1]);
    const section4Scale = useTransform(smoothProgress, [0.78, 1], [0.95, 1]);
    const section4PointerEvents = useTransform(smoothProgress, (v) => (v > 0.78 ? 'auto' : 'none'));

    return (
        <motion.div
            ref={containerRef}
            className="relative w-full min-h-[400vh] font-sans overflow-hidden selection:bg-sky-500 selection:text-white"
            style={{ backgroundColor }}
            onMouseMove={handleMouseMove}
        >
            <motion.div
                className="fixed inset-0 z-[100] bg-sky-500 pointer-events-none flex items-center justify-center"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
            />

            <motion.div
                className="fixed inset-0 z-[200] bg-sky-500 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: isLaunching ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeInOut" }}
            />

            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 perspective-[1000px]">
                <motion.div
                    className="absolute inset-0 opacity-5 will-change-transform"
                    style={{
                        backgroundImage: 'linear-gradient(#0369a1 1px, transparent 1px), linear-gradient(90deg, #0369a1 1px, transparent 1px)',
                        backgroundSize: '50px 50px',
                        opacity: useTransform(smoothProgress, [0, 0.5, 1], [0.1, 0.05, 0.2]),
                        rotateX: parallaxRotateX,
                        rotateY: parallaxRotateY,
                        scale: 1.1
                    }}
                />

                <motion.div
                    className="absolute inset-0 will-change-opacity"
                    style={{ opacity: useTransform(smoothProgress, [0.4, 0.6], [0, 1]) }}
                >
                    <CanvasStarfield />

                    <div
                        className="absolute inset-0 will-change-transform"
                        style={{
                            background: `
                            radial-gradient(circle at 10% 60%, rgba(88, 28, 135, 0.2) 0%, transparent 40%),
                            radial-gradient(circle at 95% 80%, rgba(30, 58, 138, 0.2) 0%, transparent 50%),
                            radial-gradient(circle at 30% 95%, rgba(49, 46, 129, 0.25) 0%, transparent 30%)
                        `
                        }}
                    />
                </motion.div>

                <motion.div
                    className="absolute top-[55vh] left-1/2 -translate-x-1/2 w-[100vw] h-[100vw] z-0 pointer-events-none flex items-center justify-center will-change-transform"
                    style={{
                        rotateX: parallaxRotateX,
                        rotateY: parallaxRotateY
                    }}
                >
                    <Earth
                        className="w-full h-full text-sky-900"
                        style={{
                            y: earthY,
                            scale: earthScale,
                            opacity: earthOpacity,
                            rotate: earthRotate,
                            transformOrigin: "center top"
                        }}
                    />
                </motion.div>

                <motion.div
                    style={{
                        y: useTransform(smoothProgress, [0, 0.5], [0, -1000]),
                        opacity: useTransform(smoothProgress, [0, 0.4], [1, 0])
                    }}
                    className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
                >
                    <Cloud className="absolute left-[-10%] top-[15%] text-sky-300" scale={2} speed={40} opacity={0.5} variant={1} drift delay={-120} />
                    <Cloud className="absolute right-[-5%] top-[60%] text-sky-200" scale={2.5} speed={35} opacity={0.6} variant={3} drift delay={-80} />
                    <Cloud className="absolute left-[20%] top-[85%] text-sky-300" scale={1.5} speed={53} opacity={0.4} variant={2} drift delay={-160} />
                </motion.div>
            </div>

            <motion.div
                className="relative z-10 perspective-[1000px]"
                initial={{ opacity: 0 }}
                animate={isLaunching ? { y: "100%", opacity: 0, filter: "blur(10px)" } : { y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: isLaunching ? 0 : 0.5 }}
            >
                <motion.nav
                    style={{ color: navColor, backgroundColor: navBg }}
                    className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 border-b-2 border-transparent transition-all duration-300 will-change-transform"
                >
                    <div className="flex items-center gap-3">
                        <TechLogo seed="SKY UP" size={32} />
                        <span className="font-black text-xl tracking-tighter uppercase">{t("landing.heroTitle")}</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 font-mono text-sm font-bold uppercase tracking-widest">
                        <a href="#" className="hover:text-sky-400 transition-colors">{t("landing.platform")}</a>
                        <a href="#" className="hover:text-sky-400 transition-colors">{t("landing.ventures")}</a>
                        <a href="#" className="hover:text-sky-400 transition-colors">{t("landing.protocol")}</a>
                    </div>
                </motion.nav>

                <div className="relative w-full">

                    <div className="h-screen w-full flex flex-col items-center justify-center p-6 text-center z-10 relative">
                        <motion.div
                            style={{ y: section1Y, opacity: section1Opacity, rotateX: parallaxRotateX, rotateY: parallaxRotateY }}
                            className="max-w-5xl relative will-change-transform"
                        >
                            <h1 className="text-8xl md:text-[10rem] font-black text-sky-900 mb-6 tracking-tighter leading-[0.85] uppercase relative z-10 drop-shadow-xl">
                                SKY<br />UP
                            </h1>
                            <p className="text-xl md:text-2xl text-sky-700 font-medium max-w-2xl mx-auto leading-relaxed mb-12 font-mono relative z-10">
                                {t("landing.heroSubtitle1")}<br />
                                {t("landing.heroSubtitle2")}
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
                                <button
                                    onClick={handleLaunch}
                                    className="px-10 py-5 bg-sky-600 text-white font-black text-lg hover:bg-sky-500 transition-colors shadow-[8px_8px_0px_0px_rgba(2,132,199,0.3)] active:translate-y-1 active:shadow-none flex items-center gap-3 uppercase tracking-wider rounded-none"
                                >
                                    {t("landing.startRising")} <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    <div className="h-screen w-full flex flex-col items-center justify-center p-6 z-20 relative pointer-events-none">
                        <motion.div
                            style={{ opacity: section2Opacity, scale: section2Scale, pointerEvents: section2PointerEvents }}
                            className="w-full max-w-6xl fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
                        >
                            <div className="text-center mb-16">
                                <h2 className="text-6xl md:text-7xl font-black text-sky-900 uppercase mb-4 tracking-tighter drop-shadow-lg">
                                    {t("landing.cloudEconomy")}
                                </h2>
                                <div className="w-24 h-2 bg-sky-500 mx-auto mb-6 rounded-none shadow-md" />
                                <p className="text-sky-800 text-xl max-w-2xl mx-auto font-mono font-bold drop-shadow-sm">
                                    {t("landing.scalable")}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {[
                                    { title: t("landing.zeroGravity"), icon: Rocket, desc: t("landing.zeroGravityDesc") },
                                    { title: t("landing.clearVisibility"), icon: BarChart3, desc: t("landing.clearVisibilityDesc") },
                                    { title: t("landing.atmosphericShield"), icon: Shield, desc: t("landing.atmosphericShieldDesc") }
                                ].map((feature, i) => (
                                    <FloatingElement key={i} delay={i * 0.2} yOffset={10}>
                                        <div className="bg-white border-2 border-sky-100 p-8 h-full shadow-2xl hover:border-sky-500 hover:shadow-sky-200/50 hover:-translate-y-2 transition-all duration-300 rounded-sm relative overflow-hidden group">
                                            <div className="absolute top-0 right-0 w-8 h-8 bg-sky-50 -mr-4 -mt-4 rotate-45 group-hover:bg-sky-500 transition-colors" />

                                            <div className="w-16 h-16 bg-sky-50 border-2 border-sky-100 flex items-center justify-center mb-6 text-sky-600 rounded-sm group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-500 transition-colors">
                                                <feature.icon size={32} />
                                            </div>
                                            <h3 className="text-2xl font-bold mb-4 uppercase text-sky-900 group-hover:text-sky-600 transition-colors">{feature.title}</h3>
                                            <p className="text-slate-600 font-mono text-sm leading-relaxed">{feature.desc}</p>
                                        </div>
                                    </FloatingElement>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    <div className="h-[50vh]"></div>

                    <div className="h-screen w-full flex flex-col items-center justify-center p-6 z-30 relative pointer-events-none">
                        <motion.div
                            style={{ opacity: section3Opacity, y: section3Y, pointerEvents: section3PointerEvents }}
                            className="w-full max-w-7xl fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
                        >
                            <div className="flex flex-col md:flex-row items-center gap-12">
                                <div className="flex-1 text-left space-y-8 w-full">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-900/80 border border-sky-500/50 text-sky-300 font-mono text-xs font-bold uppercase rounded-none backdrop-blur-sm shadow-lg">
                                        <Server size={14} /> {t("landing.systemArch")}
                                    </div>

                                    <h2 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter uppercase drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
                                        {t("landing.builtFor")} <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-200 to-indigo-300 filter drop-shadow-lg">{t("landing.deepSpace")}</span>
                                    </h2>
                                    <p className="text-sky-100 text-lg font-mono leading-relaxed max-w-xl drop-shadow-md font-medium">
                                        {t("landing.archDesc")}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 border border-sky-500/30 bg-slate-900/80 backdrop-blur-md shadow-lg rounded-sm">
                                            <div className="text-3xl font-black text-white mb-1 shadow-black drop-shadow-sm">99.9%</div>
                                            <div className="text-xs text-sky-400 font-mono uppercase font-bold">{t("landing.uptime")}</div>
                                        </div>
                                        <div className="p-4 border border-sky-500/30 bg-slate-900/80 backdrop-blur-md shadow-lg rounded-sm">
                                            <div className="text-3xl font-black text-white mb-1 shadow-black drop-shadow-sm">&lt;50ms</div>
                                            <div className="text-xs text-sky-400 font-mono uppercase font-bold">{t("landing.latency")}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1 w-full relative">
                                    <div className="grid grid-cols-2 gap-4 w-full">
                                        {[
                                            { icon: Database, label: t("landing.quantumStorage"), color: "text-emerald-400", border: "border-emerald-500/30", bg: "bg-slate-800/80", hover: "hover:bg-slate-700" },
                                            { icon: Network, label: t("landing.meshNetwork"), color: "text-indigo-400", border: "border-indigo-500/30", bg: "bg-slate-800/80", hover: "hover:bg-slate-700" },
                                            { icon: Cpu, label: t("landing.neuralProcessing"), color: "text-pink-400", border: "border-pink-500/30", bg: "bg-slate-800/80", hover: "hover:bg-slate-700" },
                                            { icon: Terminal, label: t("landing.commandLine"), color: "text-sky-400", border: "border-sky-500/30", bg: "bg-slate-800/80", hover: "hover:bg-slate-700" }
                                        ].map((item, i) => (
                                            <div key={i} className={`p-6 md:p-8 ${item.bg} backdrop-blur-sm border-2 ${item.border} flex flex-col items-center justify-center gap-4 md:gap-6 aspect-square shadow-[0_0_30px_rgba(0,0,0,0.3)] ${item.hover} transition-all duration-300 group`}>
                                                <div className={`p-4 rounded-full bg-black/20 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                                                    <item.icon className="w-8 h-8 md:w-12 md:h-12" />
                                                </div>
                                                <span className={`font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest text-center ${item.color} drop-shadow-sm`}>{item.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="h-[50vh]"></div>

                    <div className="h-screen w-full flex flex-col items-center justify-center p-6 z-30 relative pointer-events-none">
                        <motion.div
                            style={{ opacity: section4Opacity, scale: section4Scale, pointerEvents: section4PointerEvents }}
                            className="w-full max-w-5xl fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white text-sky-950 font-mono text-sm font-bold uppercase mb-8 border-2 border-white/50 shadow-[0_0_20px_rgba(255,255,255,0.3)] rounded-none">
                                <Globe2 size={16} /> {t("landing.interstellar")}
                            </div>

                            <h2 className="text-6xl md:text-8xl font-black text-white mb-8 leading-tight tracking-tighter uppercase drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                                {t("landing.universeAwaits")}
                            </h2>

                            <div className="bg-slate-950/80 backdrop-blur-xl border border-sky-500/50 p-12 max-w-4xl mx-auto shadow-2xl rounded-none relative overflow-hidden">
                                <div className="absolute inset-0 opacity-20"
                                    style={{
                                        backgroundImage: 'linear-gradient(#38bdf8 1px, transparent 1px), linear-gradient(90deg, #38bdf8 1px, transparent 1px)',
                                        backgroundSize: '30px 30px'
                                    }}
                                />

                                <div className="relative z-10">
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500 mb-12">
                                        {['Bolt', 'Feather', 'Lumina', 'Nebula'].map((name) => (
                                            <div key={name} className="flex items-center justify-center gap-2 text-white font-bold text-xl uppercase tracking-widest">
                                                <TechLogo seed={name} size={32} className="border-0 shadow-none" colors={['#ffffff', '#e0f2fe', '#bae6fd']} />
                                                {name}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-10 border-t border-white/10">
                                        <h3 className="text-white text-2xl font-bold mb-6 uppercase">{t("landing.ready")}</h3>
                                        <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto pointer-events-auto">
                                            <input
                                                type="email"
                                                placeholder={t("landing.enterEmail")}
                                                className="flex-1 px-6 py-4 bg-black/50 border border-sky-500 text-white placeholder:text-sky-500/50 focus:outline-none focus:border-white font-mono text-sm rounded-none transition-colors uppercase backdrop-blur-sm"
                                            />
                                            <button
                                                onClick={handleLaunch}
                                                className="px-8 py-4 bg-sky-500 text-white font-bold uppercase tracking-wider hover:bg-sky-400 transition-colors border border-transparent shadow-[0_0_15px_rgba(14,165,233,0.5)] rounded-none flex items-center justify-center gap-2"
                                            >
                                                <Zap size={16} className="fill-current" /> {t("landing.initiate")}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="h-[100vh]"></div>

                </div>

                <footer className="relative z-40 bg-black text-sky-400 py-12 px-8 text-center border-t border-sky-900/30 font-mono text-xs">
                    <div className="flex flex-col md:flex-row items-center justify-between w-full px-8 max-w-7xl mx-auto">
                        <div className="flex items-center gap-2 mb-4 md:mb-0">
                            <div className="w-4 h-4 bg-sky-600 rounded-none" />
                            <span className="font-bold text-sky-200 uppercase tracking-widest">SKY UP SYSTEMS</span>
                        </div>
                        <div className="flex gap-8 uppercase tracking-wide">
                            <a href="#" className="hover:text-white hover:underline">{t("landing.privacy")}</a>
                            <a href="#" className="hover:text-white hover:underline">{t("landing.terms")}</a>
                            <a href="#" className="hover:text-white hover:underline">{t("landing.comm")}</a>
                        </div>
                        <p className="mt-4 md:mt-0 opacity-50">{t("landing.copyright")}</p>
                    </div>
                </footer>
            </motion.div>
        </motion.div>
    );
}
