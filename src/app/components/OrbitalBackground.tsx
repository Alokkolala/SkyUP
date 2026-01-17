import React, { useEffect, useRef } from "react";

export const OrbitalBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let time = 0;

        const points: {x: number, y: number, z: number}[] = [];
        const numPoints = 600;
        const radius = 600;

        for(let i = 0; i < numPoints; i++) {
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);
            points.push({
                x: radius * Math.sin(phi) * Math.cos(theta),
                y: radius * Math.sin(phi) * Math.sin(theta),
                z: radius * Math.cos(phi)
            });
        }

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', handleResize);
        handleResize();

        const render = () => {
            time += 0.002;
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.strokeStyle = "rgba(59, 130, 246, 0.05)";
            ctx.lineWidth = 1;
            const gridSize = 100;
            const offsetX = (time * 50) % gridSize;
            
            ctx.beginPath();
            for(let x = 0; x < canvas.width; x += gridSize) {
                ctx.moveTo(x + offsetX, 0);
                ctx.lineTo(x + offsetX, canvas.height);
            }
            for(let y = 0; y < canvas.height; y += gridSize) {
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
            }
            ctx.stroke();

            const cx = canvas.width / 2;
            const cy = canvas.height * 1.5;
            
            points.forEach(p => {
                const cosY = Math.cos(time);
                const sinY = Math.sin(time);
                const x1 = p.x * cosY - p.z * sinY;
                const z1 = p.z * cosY + p.x * sinY;

                const cosX = Math.cos(0.4); 
                const sinX = Math.sin(0.4);
                const y2 = p.y * cosX - z1 * sinX;
                const z2 = z1 * cosX + p.y * sinX;

                const scale = 800 / (800 + z2);
                const x2d = cx + x1 * scale;
                const y2d = cy + y2 * scale;

                if (scale > 0) {
                    const alpha = Math.max(0, (scale - 0.5) * 0.8);
                    ctx.fillStyle = `rgba(37, 99, 235, ${alpha})`;
                    ctx.beginPath();
                    ctx.arc(x2d, y2d, 1.5 * scale, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            const beamY = (Math.sin(time * 2) * 0.5 + 0.5) * canvas.height;
            const grad = ctx.createLinearGradient(0, beamY - 50, 0, beamY + 50);
            grad.addColorStop(0, "rgba(59, 130, 246, 0)");
            grad.addColorStop(0.5, "rgba(59, 130, 246, 0.08)");
            grad.addColorStop(1, "rgba(59, 130, 246, 0)");
            ctx.fillStyle = grad;
            ctx.fillRect(0, beamY - 50, canvas.width, 100);

            animationFrameId = requestAnimationFrame(render);
        };

        render();
        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
};
