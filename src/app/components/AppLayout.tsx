import React from "react";
import { motion, AnimatePresence } from "motion/react";

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  hideHeader?: boolean;
  fullWidth?: boolean;
  action?: React.ReactNode;
}

export default function AppLayout({ 
  children, 
  title, 
  subtitle, 
  hideHeader = false,
  fullWidth = false,
  action
}: AppLayoutProps) {
  
  return (
    <>
        {!hideHeader && (
            <header className="sticky top-0 z-30 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
                <div className="flex h-20 items-center justify-between px-8 max-w-[1800px] mx-auto w-full">
                    <div className="flex flex-col justify-center">
                        <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight leading-none flex items-center gap-2">
                            {title}
                        </h1>
                        {subtitle && (
                            <div className="flex items-center gap-2 mt-1">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse shadow-[0_0_5px_rgba(59,130,246,0.5)]"></span>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                                    {subtitle}
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-6">
                        {action && (
                            <div className="pl-6 border-l border-slate-200 hidden md:block">
                                {action}
                            </div>
                        )}
                    </div>
                </div>
            </header>
        )}

        {/* Page Content */}
        <main className={`relative z-10 flex-1 flex flex-col`}>
           {/* Content Wrapper */}
           <AnimatePresence mode="wait">
                <motion.div 
                    key={title} 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className={`flex-1 ${fullWidth ? "w-full" : "max-w-[1800px] mx-auto w-full px-8 py-8"}`}
                >
                    {children}
                </motion.div>
           </AnimatePresence>
        </main>
    </>
  );
}
