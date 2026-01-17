import React, { useState, useEffect, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileText, 
  Code2, 
  BarChart4, 
  Sparkles, 
  Search, 
  Upload, 
  CheckCircle2, 
  Loader2, 
  Github, 
  Terminal,
  Activity,
  Zap,
  Cpu,
  ShieldCheck,
  Globe
} from "lucide-react";
import { useLanguage } from "@/app/context/LangContext";
import { projectId, publicAnonKey } from '/utils/supabase/info';
import { toast } from "sonner";

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-1a93d248`;

// --- HUD COMPONENTS ---

const HUDPanel = ({ children, title, className = "", status }: { children: React.ReactNode, title?: string, className?: string, status?: string }) => (
  <div className={`bg-white border border-slate-200 relative overflow-hidden flex flex-col ${className}`}>
    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-slate-900 z-10" />
    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-slate-900 z-10" />
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-slate-900 z-10" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-slate-900 z-10" />
    
    {title && (
       <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center justify-between shrink-0">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">{title}</span>
          <div className="flex items-center gap-3">
             {status && (
                <span className={`text-[9px] font-mono px-1.5 py-0.5 border ${status === 'VERIFIED' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                  {status}
                </span>
             )}
             <div className="flex gap-1">
                <div className="w-1 h-1 bg-slate-300 rounded-full" />
                <div className="w-1 h-1 bg-slate-300 rounded-full" />
             </div>
          </div>
       </div>
    )}
    <div className="relative z-0 flex-1 flex flex-col min-h-0">
        {children}
    </div>
  </div>
);

const HUDInput = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div className="space-y-1.5">
    <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
      <span className="w-1 h-2 bg-blue-600"></span>
      {label}
    </label>
    <div className="relative group">
      <input 
        {...props}
        className="w-full bg-slate-50 border border-slate-200 p-3 outline-none font-mono text-xs focus:border-blue-600 focus:bg-white transition-all rounded-none text-slate-900 placeholder:text-slate-400"
      />
      <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-blue-600 group-focus-within:w-full transition-all duration-500" />
    </div>
  </div>
);

const HUDTextArea = ({ label, ...props }: { label: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <div className="space-y-1.5">
    <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
      <span className="w-1 h-2 bg-blue-600"></span>
      {label}
    </label>
    <div className="relative group">
      <textarea 
        {...props}
        className="w-full bg-slate-50 border border-slate-200 p-3 outline-none font-mono text-xs focus:border-blue-600 focus:bg-white transition-all rounded-none min-h-[100px] resize-none text-slate-900 placeholder:text-slate-400"
      />
      <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-blue-600 group-focus-within:w-full transition-all duration-500" />
    </div>
  </div>
);

const ActionButton = ({ onClick, loading, icon: Icon, label }: { onClick: () => void, loading: boolean, icon: any, label: string }) => (
  <button 
    onClick={onClick}
    disabled={loading}
    className="w-full py-3 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
  >
    {loading ? (
      <>
        <Loader2 size={14} className="animate-spin text-blue-400" />
        <span className="animate-pulse">{label}...</span>
      </>
    ) : (
      <>
        <Icon size={14} className="group-hover:scale-110 transition-transform" />
        {label}
      </>
    )}
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
  </button>
);

const FileUploadZone = ({ onDrop, accept, label, subLabel, icon: Icon }: { onDrop: (files: File[]) => void, accept: any, label: string, subLabel: string, icon: any }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    maxFiles: 1
  });

  return (
    <div 
      {...getRootProps()} 
      className={`border-2 border-dashed transition-all cursor-pointer group flex flex-col items-center justify-center text-center p-6 ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50 hover:bg-blue-50 hover:border-blue-300'}`}
    >
      <input {...getInputProps()} />
      <Icon size={24} className={`mb-2 transition-colors ${isDragActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-600'}`} />
      <span className={`text-[9px] font-black uppercase tracking-widest transition-colors ${isDragActive ? 'text-blue-600' : 'text-slate-500 group-hover:text-blue-600'}`}>
        {isDragActive ? "DROP FILE HERE" : label}
      </span>
      <span className="text-[8px] font-mono text-slate-400 mt-1 uppercase">{subLabel}</span>
    </div>
  );
};

// --- MAIN MODULE ---

export const DataIngestionModule = () => {
  const { t } = useLanguage();
  
  // Strategic State
  const [strategic, setStrategic] = useState({ problem: '', solution: '', market: '', monetization: '' });
  
  // Technical State
  const [repoUrl, setRepoUrl] = useState('');
  const [techScanStatus, setTechScanStatus] = useState<'IDLE' | 'SCANNING' | 'COMPLETE'>('IDLE');
  const [techResults, setTechResults] = useState<any>(null);
  
  // Financial State
  const [isParsing, setIsParsing] = useState(false);
  const [parseStatus, setParseStatus] = useState<'IDLE' | 'PARSING' | 'COMPLETE'>('IDLE');

  // Load Initial State
  useEffect(() => {
    const loadState = async () => {
      try {
        const res = await fetch(`${SERVER_URL}/ingestion/state`, {
           headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        });
        if (res.ok) {
           const data = await res.json();
           if (data.strategic) setStrategic(data.strategic);
           if (data.technical) {
              setRepoUrl(data.technical.repoUrl || '');
              if (data.technical.results) {
                 setTechResults(data.technical.results);
                 setTechScanStatus('COMPLETE');
              }
           }
           if (data.financial && data.financial.status === 'COMPLETE') {
              setParseStatus('COMPLETE');
           }
        }
      } catch (e) {
        console.error("Failed to load ingestion state", e);
      }
    };
    loadState();
  }, []);

  // Save Strategic State (Debounced)
  useEffect(() => {
    // Only auto-save if user has typed something to prevent overwriting empty with empty
    if (!strategic.problem && !strategic.solution) return; 

    const timer = setTimeout(() => {
       fetch(`${SERVER_URL}/ingestion/save`, {
          method: 'POST',
          headers: { 
             'Content-Type': 'application/json',
             'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({ type: 'strategic', data: strategic })
       });
    }, 1000);
    return () => clearTimeout(timer);
  }, [strategic]);

  const handleTechScan = async () => {
    if (!repoUrl) return;
    setTechScanStatus('SCANNING');
    
    try {
      const res = await fetch(`${SERVER_URL}/ingestion/tech-scan`, {
        method: 'POST',
        headers: { 
           'Content-Type': 'application/json',
           'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({ repoUrl })
      });
      
      if (res.ok) {
        const data = await res.json();
        setTechResults(data.results);
        setTechScanStatus('COMPLETE');
        toast.success("Tech Scan Complete", { description: "Repository architecture mapped." });
      } else {
        throw new Error('Scan failed');
      }
    } catch (e) {
      console.error("Tech scan error", e);
      setTechScanStatus('IDLE');
      toast.error("Scan Failed", { description: "Could not analyze repository." });
    }
  };

  const handleFileUpload = useCallback(async (files: File[], docType: 'pitch' | 'financial') => {
    if (files.length === 0) return;
    const file = files[0];
    
    setParseStatus('PARSING');
    toast.info(`Uploading ${docType}...`);

    try {
      // 1. Upload File
      const formData = new FormData();
      formData.append('file', file);
      
      const uploadRes = await fetch(`${SERVER_URL}/upload`, {
         method: 'POST',
         headers: { 'Authorization': `Bearer ${publicAnonKey}` },
         body: formData
      });
      
      if (!uploadRes.ok) throw new Error('Upload failed');
      const uploadData = await uploadRes.json();
      
      // 2. Trigger Parse Simulation
      const parseRes = await fetch(`${SERVER_URL}/ingestion/parse-docs`, {
         method: 'POST',
         headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
         },
         body: JSON.stringify({ fileId: uploadData.id, docType })
      });

      if (!parseRes.ok) throw new Error('Parsing failed');
      
      setParseStatus('COMPLETE');
      toast.success("Documents Verified", { description: "Financial models aligned with strategy." });
      
    } catch (e) {
      console.error("Upload/Parse error", e);
      setParseStatus('IDLE');
      toast.error("Processing Failed", { description: "Could not process document." });
    }
  }, []);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 pb-12">
      
      {/* LEFT COLUMN: STRATEGIC OVERVIEW */}
      <div className="xl:col-span-8 space-y-6">
        <HUDPanel title={t("workspace.ingestion.strategic")} status={strategic.problem ? "ACTIVE" : "PENDING"}>
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <HUDTextArea 
              label={t("workspace.ingestion.problem")} 
              placeholder="// IDENTIFY MARKET PAIN POINT..."
              value={strategic.problem}
              onChange={e => setStrategic(s => ({ ...s, problem: e.target.value }))}
            />
            <HUDTextArea 
              label={t("workspace.ingestion.solution")} 
              placeholder="// DEFINE UNIQUE VALUE PROP..."
              value={strategic.solution}
              onChange={e => setStrategic(s => ({ ...s, solution: e.target.value }))}
            />
            <HUDTextArea 
              label={t("workspace.ingestion.market")} 
              placeholder="// TAM / SAM / SOM ANALYSIS..."
              value={strategic.market}
              onChange={e => setStrategic(s => ({ ...s, market: e.target.value }))}
            />
            <HUDTextArea 
              label={t("workspace.ingestion.monetization")} 
              placeholder="// REVENUE STREAMS & UNIT ECONOMICS..."
              value={strategic.monetization}
              onChange={e => setStrategic(s => ({ ...s, monetization: e.target.value }))}
            />
          </div>
        </HUDPanel>

        {/* RECENT ACTIVITY / TERMINAL LOG */}
        <div className="bg-slate-950 text-blue-400 p-6 font-mono text-[10px] border-l-4 border-blue-600 shadow-xl relative overflow-hidden">
          {/* Scanline */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent h-4 w-full animate-[scan_3s_linear_infinite] pointer-events-none" />
          
          <div className="flex items-center gap-2 mb-4 text-slate-500 pb-2 border-b border-slate-800">
            <Terminal size={14} />
            <span className="uppercase tracking-[0.2em]">System Log // Data_Ingestion_Core</span>
          </div>
          <div className="space-y-2 h-32 overflow-y-auto custom-scrollbar">
            <p className="flex gap-4">
              <span className="text-slate-600">[08:42:11]</span>
              <span>UPLINK ESTABLISHED. WAITING FOR MULTIMODAL INPUT.</span>
            </p>
            {techScanStatus === 'SCANNING' && (
              <p className="flex gap-4 animate-pulse text-amber-400">
                <span className="text-slate-600">[08:45:02]</span>
                <span>SCANNING REPOSITORY: {repoUrl}... ANALYZING ARCHITECTURAL PATTERNS.</span>
              </p>
            )}
            {techScanStatus === 'COMPLETE' && (
              <>
                <p className="flex gap-4 text-emerald-400">
                  <span className="text-slate-600">[08:48:15]</span>
                  <span>SCAN COMPLETE. TECH STACK IDENTIFIED. QUALITY INDEX: {techResults.quality}%</span>
                </p>
                <p className="flex gap-4 text-blue-300">
                  <span className="text-slate-600">[08:48:16]</span>
                  <span>DETECTED CORE: {techResults.stack.join(', ')}</span>
                </p>
              </>
            )}
            {parseStatus === 'PARSING' && (
              <p className="flex gap-4 animate-pulse text-amber-400">
                <span className="text-slate-600">[08:50:02]</span>
                <span>EXTRACTING DATA FROM PITCH_DECK.PDF... CROSS-REFERENCING FINANCIALS.XLSX</span>
              </p>
            )}
            {parseStatus === 'COMPLETE' && (
               <p className="flex gap-4 text-emerald-400">
                  <span className="text-slate-600">[08:50:45]</span>
                  <span>FINANCIAL PARSING COMPLETE. 98% CONFIDENCE INTERVAL.</span>
               </p>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: TECHNICAL & FINANCIAL */}
      <div className="xl:col-span-4 space-y-6">
        
        {/* TECHNICAL AUDIT */}
        <HUDPanel title={t("workspace.ingestion.technical")} status={techScanStatus === 'COMPLETE' ? "VERIFIED" : "IDLE"}>
          <div className="p-6 space-y-6">
            <HUDInput 
              label={t("workspace.ingestion.repo_url")} 
              placeholder="https://github.com/org/project"
              value={repoUrl}
              onChange={e => setRepoUrl(e.target.value)}
            />
            
            <ActionButton 
              icon={Search}
              loading={techScanStatus === 'SCANNING'}
              label={t("workspace.ingestion.scan_btn")}
              onClick={handleTechScan}
            />

            <AnimatePresence>
              {techResults && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="pt-4 border-t border-slate-100 space-y-4"
                >
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-slate-500 uppercase">{t("workspace.ingestion.tech_stack")}</span>
                    <div className="flex gap-1 flex-wrap justify-end">
                      {techResults.stack.map((s: string) => (
                        <span key={s} className="bg-blue-50 text-blue-600 px-1.5 py-0.5 border border-blue-100">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-slate-500 uppercase">{t("workspace.ingestion.code_quality")}</span>
                      <span className="text-emerald-600 font-bold">{techResults.quality}%</span>
                    </div>
                    <div className="h-1 bg-slate-100 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${techResults.quality}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-emerald-500"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </HUDPanel>

        {/* DOCUMENTATION INTELLIGENCE */}
        <HUDPanel title={t("workspace.ingestion.financial")} status={parseStatus === 'COMPLETE' ? "VERIFIED" : "IDLE"}>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 gap-3">
              <FileUploadZone 
                label={t("workspace.ingestion.upload_pitch")}
                subLabel="PDF, PPTX (Max 20MB)"
                icon={Upload}
                accept={{'application/pdf': ['.pdf'], 'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx']}}
                onDrop={(files) => handleFileUpload(files, 'pitch')}
              />
              
              <FileUploadZone 
                label={t("workspace.ingestion.upload_model")}
                subLabel="XLSX, CSV (Max 50MB)"
                icon={FileText}
                accept={{'text/csv': ['.csv'], 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']}}
                onDrop={(files) => handleFileUpload(files, 'financial')}
              />
            </div>

            {/* <ActionButton 
              icon={Activity}
              loading={parseStatus === 'PARSING'}
              label={t("workspace.ingestion.parse_btn")}
              onClick={() => {}} // Disabled as upload triggers it
            /> */}

            <AnimatePresence>
              {parseStatus === 'COMPLETE' && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border border-emerald-100 p-4 flex items-center gap-3"
                >
                  <ShieldCheck className="text-emerald-600 shrink-0" size={20} />
                  <div>
                    <div className="text-[10px] font-black text-emerald-800 uppercase leading-tight">Documents Verified</div>
                    <div className="text-[9px] font-mono text-emerald-600 mt-0.5">Financial alignment: 98.4% match with strategic description.</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </HUDPanel>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: -20px; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
};
