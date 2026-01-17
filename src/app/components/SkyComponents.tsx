import { motion } from "motion/react";
import React, { useMemo } from "react";

// Optimized Cloud Component
// Removed filters from SVG for performance. Using CSS opacity/color for depth.
export const Cloud: React.FC<{
  className?: string;
  speed?: number;
  scale?: number;
  opacity?: number;
  xStart?: number;
  yStart?: number;
  delay?: number;
  variant?: 1 | 2 | 3;
  isStatic?: boolean;
  drift?: boolean;
}> = React.memo(({
  className = "",
  speed = 20,
  scale = 1,
  opacity = 0.9,
  xStart = 0,
  yStart = 0,
  delay = 0,
  variant = 1,
  isStatic = false,
  drift = false,
}) => {
  const pillPaths = {
      1: "M30,55 h60 a25,25 0 0 0 0,-50 h-60 a25,25 0 0 0 0,50 z M50,30 h40 a15,15 0 0 0 0,-30 h-40 a15,15 0 0 0 0,30 z", 
      2: "M20,60 h80 a20,20 0 0 0 0,-40 h-80 a20,20 0 0 0 0,40 z", 
      3: "M10,50 h50 a20,20 0 0 0 0,-40 h-30 a15,15 0 0 1 -15,-10 h-5 a10,10 0 0 0 -10,10 v30 a10,10 0 0 0 10,10 z" 
  }

  const path = pillPaths[variant] || pillPaths[1];
  
  const animationProps = useMemo(() => {
      if (isStatic) return {};
      
      if (drift) {
          return {
            initial: { x: "-20%", y: yStart },
            animate: { x: "120vw", y: yStart },
            transition: {
                x: { duration: speed * 3, repeat: Infinity, ease: "linear", delay },
                y: { duration: 0 }
            }
          };
      } else {
        return {
            initial: { x: `${xStart}%`, y: yStart },
            animate: {
                x: [`${xStart}%`, `${xStart + 5}%`, `${xStart}%`], // Reduced movement range for perf
                y: [yStart, yStart - 10, yStart],
            },
            transition: {
                duration: speed,
                repeat: Infinity,
                repeatType: "mirror" as const,
                ease: "easeInOut",
                delay
            }
        };
      }
  }, [isStatic, drift, speed, delay, xStart, yStart]);

  return (
    <motion.svg
      viewBox="0 0 120 70"
      className={`${isStatic ? 'relative inline-block' : 'absolute'} text-white will-change-transform ${className}`}
      style={{
        width: 120 * scale,
        height: 70 * scale,
        opacity: opacity,
        // Removed drop-shadow filter for performance boost
      }}
      {...animationProps}
    >
      <path d={path} fill="currentColor" stroke="none" />
    </motion.svg>
  );
});

// Optimized Floating Element
export const FloatingElement: React.FC<{ 
    children: React.ReactNode; 
    delay?: number; 
    className?: string;
    yOffset?: number;
}> = React.memo(({ children, delay = 0, className = "", yOffset = 15 }) => {
    return (
        <motion.div
            animate={{ y: [-yOffset, yOffset, -yOffset] }}
            transition={{ 
                duration: 5, // Slightly faster for responsiveness
                repeat: Infinity, 
                ease: "easeInOut",
                delay: delay 
            }}
            className={`will-change-transform ${className}`}
        >
            {children}
        </motion.div>
    );
});

// High-Performance Earth Component
export const Earth: React.FC<{
    className?: string;
    style?: React.CSSProperties & Record<string, unknown>;
}> = React.memo(({ className = "", style = {} }) => {
    return (
        <motion.div className={`relative rounded-full will-change-transform ${className}`} style={style}>
            {/* 
                Performance Optimization: 
                - Removed multiple nested blurs. 
                - Using box-shadows for atmosphere (composited better by GPU).
            */}
            <div className="w-full h-full rounded-full overflow-hidden relative bg-[#1e40af] shadow-[0_0_80px_rgba(56,189,248,0.4)]">
                
                {/* Rotating Container */}
                <motion.div 
                    className="absolute inset-0 rounded-full will-change-transform"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, ease: "linear", repeat: Infinity }} // Faster rotation = more dynamic
                >
                    {/* Landmasses: Simple shapes, no blurs, just distinct colors */}
                    <div className="absolute top-[15%] left-[15%] w-[35%] h-[45%] bg-emerald-500 rounded-[40%] opacity-90" />
                    <div className="absolute top-[25%] right-[20%] w-[25%] h-[20%] bg-emerald-400 rounded-full opacity-80" />
                    <div className="absolute top-[45%] right-[25%] w-[10%] h-[10%] bg-green-400 rounded-full opacity-90" />
                    <div className="absolute bottom-[20%] left-[30%] w-[40%] h-[25%] bg-emerald-500 rounded-[30%] opacity-80" />
                    <div className="absolute top-[40%] -right-[10%] w-[20%] h-[40%] bg-green-600 rounded-[45%] opacity-80" />
                    <div className="absolute top-[40%] -left-[10%] w-[20%] h-[40%] bg-green-600 rounded-[45%] opacity-80" />

                    {/* Simple Grid Overlay */}
                    <svg className="absolute inset-0 w-full h-full opacity-20 text-white mix-blend-overlay" viewBox="0 0 100 100">
                        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                             <circle cx="1" cy="1" r="1" fill="currentColor" />
                        </pattern>
                        <rect width="100" height="100" fill="url(#grid)" />
                    </svg>
                </motion.div>

                {/* Lighting: Single gradient overlay instead of multiple blurs */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/60 rounded-full pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tl from-sky-300/30 via-transparent to-transparent rounded-full pointer-events-none" />

                {/* Inner Glow */}
                <div className="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(56,189,248,0.6)] pointer-events-none" />
            </div>
        </motion.div>
    );
});
