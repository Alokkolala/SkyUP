import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  LayoutGrid,
  List,
  Activity,
  ArrowUpRight,
  Database,
  Filter,
  Layers,
  Cpu,
  Globe,
  Leaf,
  Zap,
  ScanLine,
  Target
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import { useSky, Project } from "@/app/context/SkyContext";
import { useLanguage } from "@/app/context/LangContext";
import AppLayout from "@/app/components/AppLayout";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { TechLogo } from "@/app/components/TechLogo";
import { getLocalizedCategory } from "@/utils/localization";


const DeepSpaceGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    const render = () => {
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(14, 165, 233, 0.1)";
      ctx.lineWidth = 1;
      const gridSize = 50;

      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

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

const ExploreCard = ({ project, index }: { project: Project, index: number }) => {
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
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      onClick={() => navigate(`/startup/${project?.id}`)}
      className="bg-white rounded-none border border-slate-200 hover:border-blue-500 transition-all duration-300 cursor-pointer group relative overflow-hidden flex flex-col shadow-sm hover:shadow-lg"
    >
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <ImageWithFallback
          src={project.image || "https://images.unsplash.com/photo-1496096265110-f83ad7f96608?w=800&q=80"}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-md text-[9px] font-black text-slate-700 uppercase rounded-none border border-slate-200 tracking-widest">
            {category}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <TechLogo seed={name} size={42} className="shadow-sm border border-slate-100 bg-white" />
            <div>
              <h3 className="text-xl font-black text-slate-900 leading-none group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                {name}
              </h3>
              <div className="text-[9px] text-slate-400 font-bold uppercase mt-2">
                ID: {project?.id?.substring(0, 6)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1 text-blue-600 font-bold text-xs bg-blue-50 px-2 py-1 border border-blue-100">
            <Activity size={12} />
            {qualityScore}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-auto pt-4 border-t border-slate-100">
          <div>
            <div className="text-[8px] uppercase font-black text-slate-400 mb-1 tracking-widest">{t("startup.founded")}</div>
            <div className="text-sm font-bold text-slate-900 font-mono tracking-tight">SC {(valuation).toLocaleString()}</div>
          </div>
          <div>
            <div className="text-[8px] uppercase font-black text-slate-400 mb-1 tracking-widest">{t("startup.velocity")}</div>
            <div className="text-sm font-bold text-emerald-600 font-mono">+24%</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function ExplorePage() {
  const { t } = useLanguage();
  const { projects } = useSky();
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === 'All' || p.category === filter;
    return matchesSearch && matchesFilter;
  });

  const categories = ['All', 'Aerospace', 'Biotech', 'Robotics', 'Fintech', 'Tech', 'Eco', 'Transport'];

  return (
    <AppLayout title={t("explore.title")} subtitle={t("explore.subtitle")} hideHeader={true} fullWidth={true}>

      <DeepSpaceGrid />

      <div className="relative z-10 px-6 max-w-[1920px] mx-auto py-12">

        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-12">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 text-blue-600">
              <Target size={16} />
              <span className="text-xs font-mono font-bold uppercase tracking-widest">{t("explore.target")}</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-6 tracking-tighter uppercase leading-[0.85]">
              {t("explore.index")}
            </h1>
            <p className="text-slate-500 text-lg max-w-2xl leading-relaxed font-light font-mono border-l-2 border-slate-200 pl-6 italic">
              {t("explore.intel")}
            </p>
          </div>

          <div className="flex items-center gap-8 bg-white p-8 border border-slate-200 shadow-xl">
            <div className="flex flex-col items-end">
              <span className="text-4xl font-black text-slate-900 tracking-tighter">{projects.length}</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{t("explore.stats.active")}</span>
            </div>
            <div className="h-12 w-px bg-slate-200" />
            <div className="flex flex-col items-end">
              <span className="text-4xl font-black text-emerald-600 tracking-tighter">24.5%</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{t("explore.stats.growth")}</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-4 mb-12 shadow-md flex flex-col md:flex-row gap-6 items-center justify-between sticky top-24 z-40">
          <div className="relative w-full md:w-96">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={t("explore.search.placeholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent focus:border-blue-500 focus:bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none font-mono text-sm uppercase transition-all"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`
                            px-6 py-3 text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all duration-200 border
                            ${filter === cat
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                    : 'bg-white border-slate-200 text-slate-500 hover:border-blue-500 hover:text-blue-600'}
                        `}
              >
                {cat === 'All' ? t("sidebar.explore") : getLocalizedCategory(cat, t)}
              </button>
            ))}
          </div>
        </div>

        <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 1100: 3, 1400: 4 }}>
          <Masonry gutter="32px">
            {filteredProjects.map((project, index) => (
              <ExploreCard key={project.id} project={project} index={index} />
            ))}
          </Masonry>
        </ResponsiveMasonry>

        {filteredProjects.length === 0 && (
          <div className="text-center py-32 border border-dashed border-slate-300 bg-white">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-wide">{t("explore.empty.title")}</h3>
            <p className="text-slate-500 text-sm font-mono uppercase">{t("explore.empty.desc")}</p>
          </div>
        )}

      </div>
    </AppLayout>
  );
}
