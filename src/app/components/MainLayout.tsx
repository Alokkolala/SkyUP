import React, { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import LandingPage from "@/app/pages/LandingPage";
import AuthPage from "@/app/pages/AuthPage";
import DiscoveryPage from "@/app/pages/DiscoveryPage";
import ExplorePage from "@/app/pages/ExplorePage";
import StartupPage from "@/app/pages/StartupPage";
import HangarPage from "@/app/pages/HangarPage";
import MarketPage from "@/app/pages/MarketPage";
import WorkspacePage from "@/app/pages/WorkspacePage";
import SettingsPage from "@/app/pages/SettingsPage";
import Sidebar from "@/app/components/Sidebar";
import { OnboardingGuide } from "@/app/components/OnboardingGuide";
import { useSky } from "@/app/context/SkyContext";
import { Loader2 } from "lucide-react";

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isSidebarCollapsed, user, isAuthLoading } = useSky();
  const isLanding = location.pathname === "/";
  const isAuth = location.pathname.startsWith("/auth");

  useEffect(() => {
    if (!isAuthLoading && !user && !isLanding && !isAuth) {
      navigate('/auth');
    }
  }, [user, isAuthLoading, isLanding, isAuth, navigate]);

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-blue-500" size={32} />
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest animate-pulse">Initializing Secure Uplink...</div>
          <div className="text-xs font-mono text-slate-500 mt-2">
            {location.pathname === '/auth' ? 'Processing authentication...' : 'Loading session...'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={(isLanding || isAuth) ? "" : "min-h-screen bg-white flex font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900 relative overflow-hidden"}>

      {(!isLanding && !isAuth) && (
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            backgroundImage: `
                    linear-gradient(rgba(59, 130, 246, 0.05) 1px, transparent 1px), 
                    linear-gradient(90deg, rgba(59, 130, 246, 0.05) 1px, transparent 1px)
                `,
            backgroundSize: '40px 40px',
            maskImage: 'radial-gradient(circle at center, black 60%, transparent 100%)'
          }}
        />
      )}

      {(!isLanding && !isAuth) && (
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none z-0" />
      )}

      {(!isLanding && !isAuth) && (
        <div id="sidebar-nav" className="relative z-50">
          <Sidebar />
        </div>
      )}

      <div
        id="main-content"
        className={(isLanding || isAuth) ? "" : `flex-1 relative z-10 min-w-0 flex flex-col transition-all duration-300 pl-0 ${isSidebarCollapsed ? "md:pl-20" : "md:pl-64"}`}
      >
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/auth/callback" element={<AuthPage />} />
            <Route path="/discovery" element={<DiscoveryPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/startup/:id" element={<StartupPage />} />
            <Route path="/hangar" element={<HangarPage />} />
            <Route path="/market" element={<MarketPage />} />
            <Route path="/workspace" element={<WorkspacePage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </AnimatePresence>
      </div>


      {(!isLanding && !isAuth) && <OnboardingGuide />}
    </div>
  );
}