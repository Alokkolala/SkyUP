import React, { useState } from "react";
import { motion } from "motion/react";
import {
  User,
  Palette,
  Languages,
  Bell,
  ShieldCheck,
  Save,
  Check,
  ChevronRight,
  Monitor,
  Moon,
  Sun,
  Terminal,
  Activity,
  LogOut
} from "lucide-react";
import { toast } from "sonner";
import AppLayout from "@/app/components/AppLayout";
import { useLanguage } from "@/app/context/LangContext";
import { useSky } from "@/app/context/SkyContext";
import SystemLogsPanel from "@/app/components/SystemLogsPanel";
import { OrbitalBackground } from "@/app/components/OrbitalBackground";

export default function SettingsPage() {
  const { t, language, setLanguage } = useLanguage();
  const { user, signOut } = useSky();
  const [isSaving, setIsSaving] = useState(false);
  const [isLogsOpen, setIsLogsOpen] = useState(false);


  const [theme, setTheme] = useState('system');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    updates: true
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success(t("settings.success"));
    }, 1000);
  };

  const Section = ({ icon: Icon, title, children }: { icon: React.ComponentType<{ size?: number }>; title: string; children: React.ReactNode }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white/80 backdrop-blur-xl border border-blue-100/50 p-8 shadow-lg shadow-blue-900/5 relative overflow-hidden group hover:border-blue-400/50 transition-all rounded-sm"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="flex items-center gap-3 mb-8 border-b border-blue-100 pb-4">
        <div className="w-10 h-10 bg-blue-50 flex items-center justify-center text-blue-600 rounded-sm shadow-sm ring-1 ring-blue-100">
          <Icon size={20} />
        </div>
        <h3 className="text-lg font-black uppercase tracking-tight text-slate-800">{title}</h3>
      </div>
      <div className="space-y-6 relative z-10">
        {children}
      </div>
    </motion.div>
  );

  const Label = ({ children }: { children: React.ReactNode }) => (
    <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2 flex items-center gap-2">
      <span className="w-1 h-3 bg-blue-600"></span>
      {children}
    </label>
  );

  return (
    <AppLayout title={t("settings.title")} subtitle={t("settings.subtitle")} hideHeader={false} fullWidth={true}>
      <div className="w-full min-h-screen relative font-sans selection:bg-blue-100">
        <OrbitalBackground />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">

          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter drop-shadow-sm">
                {t("settings.general")}
              </h1>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mt-2">

              </p>
            </div>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-8 py-3 bg-blue-600 text-white font-bold uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
            >
              {isSaving ? <Check className="animate-pulse" size={16} /> : <Save size={16} />}
              {t("settings.save")}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <Section icon={Palette} title={t("settings.appearance")}>
              <div className="space-y-4">
                <Label>{t("settings.theme")}</Label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'light', label: t("settings.theme.light"), icon: Sun },
                    { id: 'dark', label: t("settings.theme.dark"), icon: Moon },
                    { id: 'system', label: t("settings.theme.system"), icon: Monitor }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setTheme(item.id)}
                      className={`p-4 border flex flex-col items-center gap-2 transition-all rounded-sm ${theme === item.id
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-105 ring-2 ring-blue-200'
                        : 'bg-white/50 text-slate-500 border-slate-200 hover:border-blue-300 hover:bg-white'
                        }`}
                    >
                      <item.icon size={18} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </Section>

            <Section icon={Languages} title={t("settings.language")}>
              <div className="space-y-4">
                <Label>{t("settings.language")}</Label>
                <div className="space-y-2">
                  {[
                    { id: 'en', label: 'English', code: 'EN' },
                    { id: 'es', label: 'Español', code: 'ES' },
                    { id: 'ru', label: 'Русский', code: 'RU' }
                  ].map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => setLanguage(lang.id as 'en' | 'es' | 'ru')}
                      className={`w-full p-4 border flex items-center justify-between group transition-all rounded-sm ${language === lang.id
                        ? 'bg-blue-50/80 border-blue-600 text-blue-700 shadow-sm ring-1 ring-blue-200'
                        : 'bg-white/50 border-slate-200 hover:border-blue-300 hover:bg-white'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-black w-8 h-8 rounded-sm flex items-center justify-center ${language === lang.id ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'
                          }`}>
                          {lang.code}
                        </span>
                        <span className="text-sm font-bold">{lang.label}</span>
                      </div>
                      {language === lang.id && <Check size={16} className="text-blue-600" />}
                    </button>
                  ))}
                </div>
              </div>
            </Section>

            <Section icon={Bell} title={t("settings.notifications")}>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/50 border border-slate-200 rounded-sm hover:border-blue-300 transition-colors">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{t("settings.emailNotify")}</span>
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, email: !prev.email }))}
                    className={`w-12 h-6 rounded-full transition-colors relative ${notifications.email ? 'bg-blue-600' : 'bg-slate-300'}`}
                  >
                    <motion.div
                      animate={{ x: notifications.email ? 24 : 4 }}
                      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/50 border border-slate-200 rounded-sm hover:border-blue-300 transition-colors">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{t("settings.pushNotify")}</span>
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, push: !prev.push }))}
                    className={`w-12 h-6 rounded-full transition-colors relative ${notifications.push ? 'bg-blue-600' : 'bg-slate-300'}`}
                  >
                    <motion.div
                      animate={{ x: notifications.push ? 24 : 4 }}
                      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </div>
              </div>
            </Section>

            <Section icon={ShieldCheck} title={t("settings.security")}>
              <div className="space-y-4">
                <Label>{t("settings.api")}</Label>
                <div className="flex items-center gap-2">
                  <input
                    type="password"
                    value="****************************"
                    readOnly
                    className="flex-1 p-3 bg-slate-50/50 border border-slate-200 font-mono text-xs text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-sm"
                  />
                  <button className="px-4 py-3 bg-white/80 border border-slate-200 text-[10px] font-black uppercase tracking-widest hover:border-blue-600 hover:text-blue-600 transition-colors rounded-sm shadow-sm">
                    {t("settings.regenerate")}
                  </button>
                </div>
                <div className="pt-4 flex flex-col gap-2">
                  <button className="text-left p-4 border border-slate-200 text-xs font-bold text-slate-600 hover:bg-white hover:border-blue-300 transition-all flex items-center justify-between group rounded-sm bg-white/50">
                    {t("settings.password")}
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-slate-400 group-hover:text-blue-500" />
                  </button>
                  <button className="text-left p-4 border border-slate-200 text-xs font-bold text-slate-600 hover:bg-white hover:border-blue-300 transition-all flex items-center justify-between group rounded-sm bg-white/50">
                    {t("settings.2fa")}
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-sm border border-emerald-200">{t("settings.enabled")}</span>
                  </button>
                </div>
              </div>
            </Section>

            <Section icon={Terminal} title="System Monitoring">
              <div className="space-y-4">
                <Label>Backend Logs</Label>
                <button
                  onClick={() => setIsLogsOpen(true)}
                  className="w-full p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white flex items-center justify-between group hover:from-black hover:to-blue-950 transition-all shadow-lg shadow-blue-900/20 rounded-sm border border-slate-700 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                  <div className="flex items-center gap-3 relative z-10">
                    <Activity size={20} className="text-emerald-400 animate-pulse" />
                    <div className="text-left">
                      <p className="text-sm font-black uppercase tracking-tight text-white group-hover:text-blue-200 transition-colors">Open System Logs</p>
                      <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider mt-1 group-hover:text-slate-300">

                      </p>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-blue-400 group-hover:translate-x-1 transition-transform relative z-10" />
                </button>

                <div className="p-4 bg-slate-50/50 border border-slate-200 space-y-2 rounded-sm backdrop-blur-sm">
                  <p className="text-[10px] font-mono text-slate-600 uppercase tracking-wider flex items-center gap-2">
                    Status: <span className="text-emerald-600 font-bold flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> OPERATIONAL</span>
                  </p>
                  <p className="text-[10px] font-mono text-slate-500">
                    Logs are stored in KV store with automatic cleanup
                  </p>
                </div>
              </div>
            </Section>

            <Section icon={User} title="Account Session">
              <div className="space-y-4">
                <Label>Current Session</Label>
                <div className="p-4 bg-white/50 border border-slate-200 rounded-sm">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm">
                      {user?.email?.slice(0, 2).toUpperCase() || 'US'}
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className="text-xs font-bold text-slate-900 truncate">{user?.email || 'Guest User'}</p>
                      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">ID: {user?.id?.slice(0, 8) || 'Unknown'}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={signOut}
                  className="w-full p-3 border border-red-200 text-red-600 bg-red-50/50 hover:bg-red-100/50 hover:border-red-300 transition-all text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 rounded-sm"
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            </Section>

          </div>

          <div className="mt-12 pt-8 border-t border-slate-200/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 text-[10px] font-mono text-slate-400 uppercase tracking-widest">
              <span>{t("settings.session")}: ACTIVE</span>
              <span>•</span>
              <span>ID: {user?.id?.slice(0, 8).toUpperCase() || '884-XJ-9'}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><ShieldCheck size={10} className="text-emerald-500" /> {t("settings.encrypted")}</span>
            </div>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">© 2026 Sky Up Systems</p>
          </div>

        </div>
      </div>

      <SystemLogsPanel isOpen={isLogsOpen} onClose={() => setIsLogsOpen(false)} />
    </AppLayout>
  );
}
