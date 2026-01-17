import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronRight, Navigation, LayoutDashboard, Globe, Scan, Target, Database, Activity } from "lucide-react";
import { useLanguage } from "@/app/context/LangContext";
import { useSky } from "@/app/context/SkyContext";

// --- ANIMATED COMPONENTS ---

const TypewriterText = ({ text }: { text: string }) => {
    const words = text.split(" ");
    
    return (
        <p className="text-base text-slate-600 font-mono leading-relaxed mb-8 h-auto min-h-[5rem]">
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.05, delay: i * 0.03 }}
                    className="inline-block mr-1.5"
                >
                    {word}
                </motion.span>
            ))}
        </p>
    );
};

const ScannerLine = () => (
    <motion.div 
        className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 z-10"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
    />
);

const PulseGrid = () => (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-5">
        <div 
            className="w-full h-full" 
            style={{ 
                backgroundImage: 'linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)',
                backgroundSize: '20px 20px'
            }}
        />
    </div>
);

export const OnboardingGuide = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { t } = useLanguage();
  const { isGuideOpen, setIsGuideOpen } = useSky();

  const STEPS = useMemo(() => [
    {
        target: "body",
        title: t("guide.step1.title"),
        subtitle: t("guide.step1.subtitle"),
        content: t("guide.step1.content"),
        icon: <Globe size={32} className="text-blue-500" />,
        stats: [
            { label: t("guide.latency"), value: "12ms" },
            { label: t("guide.uptime"), value: "99.9%" }
        ]
    },
    {
        target: "#sidebar-nav",
        title: t("guide.step2.title"),
        subtitle: t("guide.step2.subtitle"),
        content: t("guide.step2.content"),
        icon: <Navigation size={32} className="text-emerald-500" />,
        position: "left-24 top-1/2 -translate-y-1/2",
        stats: [
            { label: t("guide.modules"), value: "05" },
            { label: t("guide.access"), value: "User" }
        ]
    },
    {
        target: "#main-content",
        title: t("guide.step3.title"),
        subtitle: t("guide.step3.subtitle"),
        content: t("guide.step3.content"),
        icon: <LayoutDashboard size={32} className="text-purple-500" />,
        position: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
        stats: [
            { label: t("guide.res"), value: "4K" },
            { label: t("guide.fps"), value: "60" }
        ]
    }
  ], [t]);

  useEffect(() => {
    const hasSeenGuide = localStorage.getItem("sky_has_seen_guide");
    if (!hasSeenGuide) {
      const timer = setTimeout(() => setIsGuideOpen(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [setIsGuideOpen]);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleClose();
    }
  };

  const handleClose = () => {
    setIsGuideOpen(false);
    setCurrentStep(0);
    localStorage.setItem("sky_has_seen_guide", "true");
  };

  if (!isGuideOpen) return null;

  const step = STEPS[currentStep];

  return (
    <AnimatePresence mode="wait">
      {isGuideOpen && (
        <div className="fixed inset-0 z-[100] pointer-events-auto font-sans">
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
          />

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             
             <motion.div
                key={currentStep}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
                className={`pointer-events-auto absolute ${step.position || "inset-0 m-auto w-full max-w-xl h-fit"}`}
             >
                <div className="relative bg-white/95 backdrop-blur-2xl border border-white/50 p-8 md:p-10 rounded-none shadow-2xl w-full max-w-xl mx-auto overflow-hidden group">
                    
                    <PulseGrid />
                    <ScannerLine />
                    
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-blue-500 z-20" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-blue-500 z-20" />

                    <div className="flex items-center justify-between mb-8 relative z-10 border-b border-slate-100 pb-4">
                        <div className="flex gap-2">
                             {STEPS.map((_, i) => (
                                <div key={i} className="flex flex-col items-center gap-1">
                                    <div 
                                        className={`h-1.5 w-12 transition-all duration-300 ${
                                            i === currentStep ? 'bg-blue-600' : 'bg-slate-200'
                                        }`} 
                                    />
                                    {i === currentStep && (
                                        <motion.span layoutId="step-label" className="text-[9px] font-black uppercase text-blue-600 tracking-widest">
                                            Step 0{i+1}
                                        </motion.span>
                                    )}
                                </div>
                             ))}
                        </div>
                        <button 
                            onClick={handleClose}
                            className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors rounded-full"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-start gap-6 mb-6">
                            <motion.div 
                                animate={{ 
                                    boxShadow: ["0 0 0px rgba(59,130,246,0)", "0 0 20px rgba(59,130,246,0.2)", "0 0 0px rgba(59,130,246,0)"]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="p-5 bg-gradient-to-br from-white to-blue-50 border border-blue-100 rounded-sm shadow-sm"
                            >
                                {step.icon}
                            </motion.div>
                            
                            <div>
                                <motion.div 
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="flex items-center gap-2 mb-1"
                                >
                                    <Activity size={12} className="text-blue-500" />
                                    <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">{step.subtitle}</span>
                                </motion.div>
                                <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-2">{step.title}</h3>
                            </div>
                        </div>

                        <TypewriterText text={step.content} />

                        <div className="grid grid-cols-3 gap-4 mb-8 border-t border-slate-100 pt-6">
                            {step.stats.map((stat, i) => (
                                <div key={i} className="flex flex-col">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</span>
                                    <span className="text-sm font-black text-slate-900 font-mono">{stat.value}</span>
                                </div>
                            ))}
                            <div className="flex flex-col">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{t("guide.status")}</span>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                                    <span className="text-sm font-bold text-emerald-600">{t("guide.active")}</span>
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={handleNext}
                            className="w-full py-5 bg-slate-900 text-white font-bold uppercase tracking-[0.2em] text-sm hover:bg-blue-600 transition-colors flex items-center justify-center gap-3 group relative overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {currentStep === STEPS.length - 1 ? t("guide.initialize") : t("guide.next")}
                                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </div>

                </div>
             </motion.div>

          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
