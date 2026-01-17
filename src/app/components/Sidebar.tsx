import React, { useState } from "react";
import {
  Brain,
  Cpu,
  Zap,
  Shield,
  Rocket,
  Globe2,
  Database,
  BarChart3,
  Search,
  ArrowRight,
  TrendingUp,
  X,
  MessageSquare,
  Users,
  Settings,
  Bell,
  LogOut,
  Maximize,
  Minimize,
  Eye,
  Menu,
  ChevronLeft,
  ChevronRight,
  User,
  Star,
  Layers,
  LayoutGrid,
  Map,
  Compass,
  Briefcase,
  HelpCircle,
  Languages,
  LayoutDashboard
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { TechLogo } from "@/app/components/TechLogo";
import { useSky } from "@/app/context/SkyContext";
import { useLanguage } from "@/app/context/LangContext";
import { toast } from "sonner";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isSidebarCollapsed, toggleSidebar, setIsGuideOpen, user, signOut } = useSky();
  const { t, language, setLanguage } = useLanguage();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const collapsed = isSidebarCollapsed;

  const handleTriggerGuide = () => {
    setIsGuideOpen(true);
    if (isMobileOpen) setIsMobileOpen(false);
  };

  const handleLogout = () => {
    signOut();
    navigate('/auth');
  };

  const toggleLanguage = () => {
    if (language === 'en') {
      setLanguage('es');
    } else if (language === 'es') {
      setLanguage('ru');
    } else {
      setLanguage('en');
    }
  };

  const getLanguageLabel = () => {
    if (language === 'en') return 'English';
    if (language === 'es') return 'Español';
    return 'Русский';
  };

  const navItems = [
    { name: t("sidebar.dashboard"), path: "/discovery", icon: LayoutDashboard },
    { name: t("sidebar.explore"), path: "/explore", icon: Search },
    { name: t("sidebar.portfolio"), path: "/hangar", icon: Briefcase },
    { name: t("sidebar.market"), path: "/market", icon: TrendingUp },
    { name: t("sidebar.workspace"), path: "/workspace", icon: LayoutGrid },
  ];

  const secondaryItems = [
    { name: t("sidebar.settings"), path: "/settings", icon: Settings },
  ];

  return (
    <>
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-white border border-blue-100 text-blue-600 rounded-sm md:hidden shadow-sm"
      >
        <Menu size={24} />
      </button>

      <div className={`
        fixed top-0 left-0 h-full z-40 bg-white border-r border-blue-100 transition-all duration-300 flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)]
        ${collapsed ? "w-20" : "w-64"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>

        <div className={`h-20 flex items-center ${collapsed ? "justify-center" : "px-6 justify-between"} border-b border-blue-50`}>
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center shadow-lg shadow-blue-200">
                <Rocket className="text-white fill-current" size={16} />
              </div>
              <span className="font-black text-slate-900 tracking-wider text-lg uppercase">Sky Up</span>
            </div>
          )}
          {collapsed && (
            <div className="w-10 h-10 bg-blue-600 rounded-sm flex items-center justify-center shadow-lg shadow-blue-200">
              <Rocket className="text-white fill-current" size={20} />
            </div>
          )}

          <button
            onClick={toggleSidebar}
            className="hidden md:flex p-1 hover:bg-blue-50 rounded text-slate-400 hover:text-blue-600 transition-colors"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        <div className="flex-1 py-6 flex flex-col gap-2 overflow-y-auto overflow-x-hidden">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  relative flex items-center gap-4 px-6 py-3 transition-all duration-200 group
                  ${isActive ? "text-blue-700 bg-blue-50/80" : "text-slate-500 hover:text-blue-600 hover:bg-blue-50/50"}
                `}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 shadow-[0_0_10px_#2563eb]" />
                )}
                <item.icon size={20} className={`flex-shrink-0 transition-colors ${isActive ? "text-blue-600" : "text-slate-400 group-hover:text-blue-500"}`} />

                {!collapsed && (
                  <span className={`font-mono text-sm font-bold tracking-wide uppercase whitespace-nowrap ${isActive ? "text-blue-900" : ""}`}>
                    {item.name}
                  </span>
                )}

                {collapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-1 bg-blue-900 text-white text-xs font-mono rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}

          <div className="my-4 border-t border-blue-50 mx-6" />

          {secondaryItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`
                  relative flex items-center gap-4 px-6 py-3 transition-all duration-200 group text-slate-500 hover:text-blue-600 hover:bg-blue-50/50
                `}
            >
              <item.icon size={18} className="flex-shrink-0 group-hover:text-blue-500 transition-colors" />
              {!collapsed && (
                <span className="font-mono text-xs font-bold tracking-wide uppercase whitespace-nowrap">
                  {item.name}
                </span>
              )}
            </Link>
          ))}

          <button
            onClick={handleTriggerGuide}
            className={`
               relative flex items-center gap-4 px-6 py-3 transition-all duration-200 group text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 w-full text-left
             `}
          >
            <HelpCircle size={18} className="flex-shrink-0 group-hover:text-blue-500 transition-colors" />
            {!collapsed && (
              <span className="font-mono text-xs font-bold tracking-wide uppercase whitespace-nowrap">
                {t("sidebar.help")}
              </span>
            )}
            {collapsed && (
              <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-1 bg-blue-900 text-white text-xs font-mono rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl">
                {t("sidebar.replayGuide")}
              </div>
            )}
          </button>

          <button
            onClick={toggleLanguage}
            className={`
               relative flex items-center gap-4 px-6 py-3 transition-all duration-200 group text-slate-500 hover:text-blue-600 hover:bg-blue-50/50 w-full text-left
             `}
          >
            <Languages size={18} className="flex-shrink-0 group-hover:text-blue-500 transition-colors" />
            {!collapsed && (
              <span className="font-mono text-xs font-bold tracking-wide uppercase whitespace-nowrap flex items-center gap-2">
                {getLanguageLabel()}
                <span className="px-1.5 py-0.5 bg-blue-100 text-blue-600 rounded text-[9px]">{language.toUpperCase()}</span>
              </span>
            )}
          </button>

        </div>

        <div className={`p-4 border-t border-blue-50 bg-slate-50/30 ${collapsed ? "flex justify-center" : ""}`}>
          <div className={`flex items-center gap-3 ${collapsed ? "flex-col" : ""}`}>
            <div className="w-10 h-10 rounded-full bg-white border border-blue-100 flex items-center justify-center relative shadow-sm">
              <User size={20} className="text-slate-400" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-blue-500 border-2 border-white rounded-full" />
            </div>
            {!collapsed && (
              <div className="flex-1 overflow-hidden">
                <div className="text-xs font-black text-slate-900 truncate uppercase tracking-wider">
                  {user ? user.email?.split('@')[0] : t("sidebar.profile")}
                </div>
                <div className="text-[10px] text-blue-500 font-mono truncate">
                  {user ? "Online" : "Guest Mode"}
                </div>
              </div>
            )}
          </div>
        </div>

        {user && (
          <div className={`p-4 border-t border-blue-50 ${collapsed ? "flex justify-center" : ""}`}>
            <button
              onClick={handleLogout}
              className={`
                flex items-center gap-3 transition-all duration-200 group hover:bg-red-50 rounded p-2
                ${collapsed ? "justify-center" : "w-full"}
              `}
            >
              <LogOut size={18} className="text-red-500 group-hover:text-red-600 transition-colors" />
              {!collapsed && (
                <span className="font-mono text-xs font-bold tracking-wide uppercase text-red-500 group-hover:text-red-600">
                  Logout
                </span>
              )}
              {collapsed && (
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-1 bg-red-600 text-white text-xs font-mono rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl">
                  Logout
                </div>
              )}
            </button>
          </div>
        )}

      </div>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/20 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}