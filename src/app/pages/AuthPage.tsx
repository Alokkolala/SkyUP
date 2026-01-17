import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  ChevronRight,
  Loader2,
  Fingerprint,
  Scan,
  Globe
} from "lucide-react";
import { toast } from "sonner";
import { useSky } from "@/app/context/SkyContext";
import { projectId, publicAnonKey } from "@/utils/supabase/info";

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-1a93d248`;

export default function AuthPage() {
  const navigate = useNavigate();
  const { user, isAuthLoading, refreshSession } = useSky();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [isLoading, setIsLoading] = useState(false);
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'verified'>('idle');
  const [form, setForm] = useState({ email: '', password: '', name: '' });


  useEffect(() => {
    if (!isAuthLoading && user) {
      navigate('/discovery');
    }
  }, [user, isAuthLoading, navigate]);


  useEffect(() => {
    setScanStatus('scanning');
    const timer = setTimeout(() => setScanStatus('idle'), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleSignup = async () => {
    const response = await fetch(`${SERVER_URL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify({
        email: form.email,
        password: form.password,
        name: form.name || form.email.split('@')[0]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Signup failed');
    }

    if (!data.user || !data.token) {
      throw new Error('Invalid response from server');
    }


    localStorage.setItem('auth_token', data.token);
    localStorage.setItem('auth_user', JSON.stringify(data.user));

    setScanStatus('verified');
    toast.success("Account Created", { description: `Welcome, ${data.user.name}!` });


    refreshSession();

    setTimeout(() => navigate('/discovery'), 800);
  };

  const handleSignin = async () => {
    const response = await fetch(`${SERVER_URL}/signin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify({
        email: form.email,
        password: form.password
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Sign in failed');
    }

    if (!data.user || !data.token) {
      throw new Error('Invalid response from server');
    }


    localStorage.setItem('auth_token', data.token);
    localStorage.setItem('auth_user', JSON.stringify(data.user));

    setScanStatus('verified');
    toast.success("Access Granted", { description: `Welcome back, ${data.user.name}!` });


    refreshSession();

    setTimeout(() => navigate('/discovery'), 800);
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setScanStatus('scanning');

    try {
      if (mode === 'signup') {
        await handleSignup();
      } else {
        await handleSignin();
      }
    } catch (err) {
      setScanStatus('idle');

      const errorMsg = err instanceof Error ? err.message : 'Authentication failed';

      if (errorMsg.toLowerCase().includes('already exists')) {
        toast.error("Account Exists", {
          description: "This email is already registered. Try signing in instead."
        });
        setMode('signin');
      } else if (errorMsg.toLowerCase().includes('invalid credentials')) {
        toast.error("Invalid Credentials", {
          description: "Email or password is incorrect"
        });
      } else {
        toast.error("Authentication Failed", {
          description: errorMsg
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestAccess = () => {
    toast.success("Guest Access Granted", {
      description: "Exploring in demo mode"
    });
    navigate('/discovery');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden font-sans selection:bg-blue-500/30 selection:text-blue-200">

      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)'
        }}
      />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="w-[800px] h-[800px] border border-blue-900/30 rounded-full animate-[spin_60s_linear_infinite]" />
        <div className="w-[600px] h-[600px] border border-blue-800/20 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-0 relative z-10 shadow-[0_0_100px_rgba(37,99,235,0.1)]">

        <div className="bg-slate-900 text-white p-12 flex flex-col justify-between relative overflow-hidden border-r border-slate-800">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600" />

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 flex items-center justify-center">
                <Globe className="animate-pulse" size={24} />
              </div>
              <h1 className="text-2xl font-black uppercase tracking-tighter">Sky Up <span className="text-blue-500">Secure</span></h1>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-4xl font-black uppercase tracking-tighter leading-none italic">
                  {mode === 'signin' ? 'Resume Session' : 'Initialize Node'}
                </h2>
                <p className="text-blue-300 font-mono text-xs uppercase tracking-widest max-w-sm">
                  {mode === 'signin' ? '// ENTER CREDENTIALS TO RESTORE UPLINK.' : '// CREATE NEW VENTURE PROFILE.'}
                </p>
              </div>

              <div className="h-32 border border-slate-700 bg-slate-800/50 relative overflow-hidden flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {scanStatus === 'scanning' && (
                    <motion.div
                      key="scanning"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-2 text-blue-400"
                    >
                      <Scan size={32} className="animate-pulse" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Biometric Scan Active</span>
                    </motion.div>
                  )}
                  {scanStatus === 'idle' && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-2 text-slate-500"
                    >
                      <Fingerprint size={32} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Waiting for Input</span>
                    </motion.div>
                  )}
                  {scanStatus === 'verified' && (
                    <motion.div
                      key="verified"
                      initial={{ opacity: 0, scale: 1.2 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center gap-2 text-emerald-400"
                    >
                      <ShieldCheck size={48} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Identity Confirmed</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {scanStatus === 'scanning' && (
                  <div className="absolute inset-0 bg-blue-500/10 h-[2px] w-full top-0 animate-[scan_2s_ease-in-out_infinite]" />
                )}
              </div>
            </div>
          </div>

          <div className="font-mono text-[10px] text-slate-500 flex justify-between uppercase">
            <span>Storage: KV-STORE</span>
            <span>Status: ONLINE</span>
          </div>
        </div>

        <div className="bg-white p-12 flex flex-col justify-center relative">
          <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-slate-200" />
          <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-slate-200" />
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-slate-200" />
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-slate-200" />

          <form onSubmit={handleAuth} className="space-y-6 relative z-10">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                  <span className="w-1 h-3 bg-blue-600"></span> Email Address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-4 outline-none font-mono text-sm text-slate-900 focus:border-blue-600 transition-colors"
                  placeholder="operator@skyup.com"
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                  <span className="w-1 h-3 bg-blue-600"></span> Password
                </label>
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 p-4 outline-none font-mono text-sm text-slate-900 focus:border-blue-600 transition-colors"
                  placeholder="••••••••••••"
                  disabled={isLoading}
                />
              </div>
              {mode === 'signup' && (
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                    <span className="w-1 h-3 bg-blue-600"></span> Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 p-4 outline-none font-mono text-sm text-slate-900 focus:border-blue-600 transition-colors"
                    placeholder="Commander Name"
                    disabled={isLoading}
                  />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'signin' ? 'signup' : 'signin');
                  setForm({ email: '', password: '', name: '' });
                }}
                disabled={isLoading}
                className="text-[10px] font-black uppercase text-slate-400 hover:text-blue-600 transition-colors tracking-widest disabled:opacity-50"
              >
                {mode === 'signin' ? 'Create Account' : 'Have Account? Sign In'}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-4 text-xs font-black uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-[4px_4px_0px_0px_rgba(37,99,235,1)] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin text-blue-400" />
                  <span className="animate-pulse">Authenticating...</span>
                </>
              ) : (
                <>
                  <Lock size={16} className="group-hover:scale-110 transition-transform" />
                  {mode === 'signin' ? 'Access Workspace' : 'Create Account'}
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100">
            <div className="text-center">
              <button
                type="button"
                onClick={handleGuestAccess}
                disabled={isLoading}
                className="text-[10px] font-black uppercase text-slate-400 hover:text-blue-600 transition-colors tracking-widest flex items-center justify-center gap-2 mx-auto border-b border-transparent hover:border-blue-600 pb-1 disabled:opacity-50"
              >
                Continue as Guest <ChevronRight size={10} />
              </button>
              <p className="text-[9px] font-mono text-slate-400 uppercase mt-2">No registration required</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}