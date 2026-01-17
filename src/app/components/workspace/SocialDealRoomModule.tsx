import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquare, 
  Bot, 
  FileText, 
  Calendar, 
  History, 
  Star, 
  ShieldCheck, 
  ShieldAlert,
  Send, 
  MoreVertical,
  Paperclip,
  CheckCheck,
  Zap,
  Clock,
  ChevronRight,
  TrendingUp,
  User,
  ExternalLink,
  Award,
  AlertCircle,
  Lock,
  FileKey,
  PenTool,
  Upload,
  File,
  CheckCircle,
  Shield,
  Terminal,
  Download,
  Trash2,
  RefreshCw,
  Activity,
  Loader2
} from "lucide-react";
import { useLanguage } from "@/app/context/LangContext";
import { toast } from "sonner";
import { projectId, publicAnonKey } from '/utils/supabase/info';
import SystemLogsPanel from "@/app/components/SystemLogsPanel";

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-1a93d248`;

// --- HUD COMPONENTS ---

const HUDPanel = ({ children, title, className = "" }: { children: React.ReactNode, title?: string, className?: string }) => (
  <div className={`bg-white border border-slate-200 relative overflow-hidden flex flex-col ${className}`}>
    {/* Corner Markers */}
    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-slate-900 z-10" />
    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-slate-900 z-10" />
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-slate-900 z-10" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-slate-900 z-10" />
    
    {title && (
       <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center justify-between shrink-0">
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">{title}</span>
          <div className="flex gap-1">
             <div className="w-1 h-1 bg-slate-300 rounded-full" />
             <div className="w-1 h-1 bg-slate-300 rounded-full" />
             <div className="w-1 h-1 bg-slate-300 rounded-full" />
          </div>
       </div>
    )}
    <div className="relative z-0 flex-1 flex flex-col min-h-0">
        {children}
    </div>
  </div>
);

// --- MOCK DATA FOR FALLBACK ---
const DEFAULT_CHAT = [
  { id: 1, sender: 'ai', text: "// SYSTEM ONLINE. Secure channel established. Ready for analysis.", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), type: 'bot' },
];

const PROJECT_EVOLUTION = [
  { date: '2025-11-20', title: 'Pivot: B2C to Enterprise B2B', desc: 'Shifted focus to long-term aerospace maintenance contracts.', impact: 'High' },
  { date: '2025-08-15', title: 'Pre-seed Round Closed', desc: 'Raised $450k from orbital-specialized angels.', impact: 'Critical' },
  { date: '2025-05-10', title: 'MVP V1.0 Deployed', desc: 'Initial debris tracking algorithm validated.', impact: 'Tech' },
];

const VERIFIED_FEEDBACK = [
  { user: 'Sarah Vance', role: 'Venture Partner', rating: 5, comment: 'Exceptional focus on technical documentation. Alex is a transparent founder.', date: '3 months ago' },
  { user: 'Marco Rossi', role: 'Lead Investor', rating: 4, comment: 'Strong execution. Project evolution log shows consistent growth.', date: '1 month ago' },
];

// --- SUB-COMPONENTS ---

const ChatMessage = ({ msg }: any) => (
  <motion.div 
    initial={{ opacity: 0, x: msg.sender === 'founder' ? 20 : -20 }}
    animate={{ opacity: 1, x: 0 }}
    className={`flex flex-col mb-6 ${msg.sender === 'founder' ? 'items-end' : 'items-start'}`}
  >
    <div className={`max-w-[85%] p-4 border relative ${
      msg.type === 'bot' 
        ? 'bg-blue-50/50 border-blue-200 text-blue-800 font-mono text-[10px]' 
        : msg.sender === 'founder'
          ? 'bg-slate-900 border-slate-900 text-white'
          : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* Message Decorator */}
      {msg.sender === 'founder' && <div className="absolute top-0 right-0 w-2 h-2 bg-blue-500" />}
      {msg.sender !== 'founder' && msg.type !== 'bot' && <div className="absolute top-0 left-0 w-2 h-2 bg-slate-300" />}

      {msg.type === 'bot' && (
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-blue-100/50">
          <Bot size={12} />
          <span className="font-black uppercase tracking-tighter">AI Protocol</span>
        </div>
      )}
      
      <p className={`text-xs leading-relaxed ${msg.type === 'bot' ? 'font-mono' : 'font-sans font-medium'}`}>{msg.text}</p>
    </div>
    
    <div className="mt-1 flex items-center gap-2 px-1 opacity-60">
      <span className="text-[9px] font-mono uppercase tracking-widest">{msg.time}</span>
      {msg.sender === 'founder' && <CheckCheck size={10} className="text-blue-500" />}
    </div>
  </motion.div>
);

const EvolutionLog = () => (
  <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
    {PROJECT_EVOLUTION.map((event, i) => (
      <div key={i} className="relative pl-8 group">
        <div className={`absolute left-0 top-0.5 w-6 h-6 flex items-center justify-center border bg-white z-10 transition-colors ${event.impact === 'Critical' ? 'border-red-500 text-red-500' : event.impact === 'High' ? 'border-blue-600 text-blue-600' : 'border-slate-300 text-slate-400'}`}>
          <div className={`w-1.5 h-1.5 rounded-full ${event.impact === 'Critical' ? 'bg-red-500' : event.impact === 'High' ? 'bg-blue-600' : 'bg-slate-300'}`} />
        </div>
        <div>
          <div className="text-[9px] font-mono text-slate-400 mb-1 flex items-center gap-2">
             {event.date}
             <span className={`px-1 py-px text-[8px] uppercase font-bold border ${event.impact === 'Critical' ? 'border-red-200 bg-red-50 text-red-600' : 'border-slate-200 bg-slate-50 text-slate-500'}`}>
                {event.impact}
             </span>
          </div>
          <h4 className="text-xs font-black uppercase text-slate-900 tracking-tight mb-1 group-hover:text-blue-600 transition-colors">{event.title}</h4>
          <p className="text-[10px] text-slate-500 leading-relaxed max-w-xs">{event.desc}</p>
        </div>
      </div>
    ))}
  </div>
);

const DocumentRow = ({ doc, onSign }: { doc: any, onSign: (id: string) => void }) => (
  <div className="flex items-center justify-between p-4 border border-slate-100 bg-white hover:border-blue-500 transition-all group relative overflow-hidden">
    <div className="flex items-center gap-4 relative z-10">
      <div className={`p-2.5 ${doc.status === 'signed' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600'} transition-colors`}>
        <FileText size={18} />
      </div>
      <div>
        <div className="text-xs font-black text-slate-900 uppercase tracking-tight">{doc.name}</div>
        <div className="text-[9px] font-mono text-slate-400 uppercase flex items-center gap-2 mt-0.5">
          <span>{doc.type}</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full" />
          <span>{doc.date}</span>
        </div>
      </div>
    </div>
    <div className="relative z-10">
      {doc.status === 'signed' ? (
        <div className="flex items-center gap-1.5 text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-1 border border-emerald-100">
          <CheckCircle size={10} /> Signed
        </div>
      ) : (
        <button 
          onClick={() => onSign(doc.id)}
          className="flex items-center gap-1.5 text-[9px] font-black uppercase text-white bg-blue-600 px-4 py-1.5 hover:bg-blue-500 shadow-sm transition-all"
        >
          <PenTool size={10} /> Sign Now
        </button>
      )}
    </div>
    {/* Hover Effect */}
    <div className="absolute inset-0 bg-blue-50/50 translate-x-full group-hover:translate-x-0 transition-transform duration-500 pointer-events-none z-0" />
  </div>
);

// --- MAIN MODULE ---

export const SocialDealRoomModule = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'chat' | 'docs' | 'files'>('chat');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(DEFAULT_CHAT);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Real data state
  const [docs, setDocs] = useState<any[]>([]);
  const [files, setFiles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLogsOpen, setIsLogsOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { 'Authorization': `Bearer ${publicAnonKey}` };
        
        // Fetch All Data in Parallel
        const [docsRes, filesRes, historyRes] = await Promise.all([
          fetch(`${SERVER_URL}/docs`, { headers }),
          fetch(`${SERVER_URL}/files`, { headers }),
          fetch(`${SERVER_URL}/ai/history`, { headers })
        ]);
        
        if (docsRes.ok) setDocs(await docsRes.json());
        if (filesRes.ok) setFiles(await filesRes.json());
        if (historyRes.ok) {
           const history = await historyRes.json();
           if (history.length > 0) setMessages(history);
        }
      } catch (e) {
        console.error("Failed to fetch data", e);
        toast.error("System Malfunction", { description: "Could not sync with central vault." });
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, activeTab]);

  const handleSend = async () => {
    if (!message.trim() || isSending) return;
    setIsSending(true);
    
    // User Message (Optimistic)
    const userMsg = { 
        id: Date.now(), 
        sender: 'founder', 
        text: message, 
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };
    setMessages(prev => [...prev, userMsg]);
    setMessage('');
    
    try {
      const res = await fetch(`${SERVER_URL}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMsg.text,
          context: `Previous messages: ${messages.slice(-5).map(m => m.text).join(' | ')}`
        })
      });
      
      const data = await res.json();
      
      if (data.text) {
         setMessages(prev => [...prev, {
           id: Date.now() + 1,
           sender: 'ai',
           type: 'bot',
           text: data.text,
           time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
         }]);
      } else if (data.history) {
         // Sync full history if provided
         setMessages(data.history);
      }
    } catch (e) {
      toast.error("AI Uplink Failed", { description: "Switching to local mode." });
      setMessages(prev => [...prev, {
           id: Date.now() + 1,
           sender: 'ai',
           type: 'bot',
           text: "// ERROR: UPLINK FAILED. PLEASE RETRY CONNECTION.",
           time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
        setIsSending(false);
    }
  };

  const handleSignDocument = async (id: string) => {
    try {
      const res = await fetch(`${SERVER_URL}/sign`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({ id })
      });
      
      if (res.ok) {
        setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'signed' } : d));
        toast.success("Document Signed", { description: "Cryptographic signature applied." });
      }
    } catch (e) {
      toast.error("Signature failed");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    
    const fileToUpload = e.target.files[0];
    const formData = new FormData();
    formData.append('file', fileToUpload);

    const promise = fetch(`${SERVER_URL}/upload`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${publicAnonKey}` },
      body: formData
    }).then(async r => {
      if (!r.ok) throw new Error("Upload failed");
      const newFile = await r.json();
      setFiles(prev => [...prev, newFile]);
      return newFile;
    });

    toast.promise(promise, {
      loading: 'Encrypting payload...',
      success: (data) => `Securely uploaded ${data.name}`,
      error: 'Upload failed'
    });
    
    e.target.value = '';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-[600px]">
      
      {/* LEFT: COMMS & DATA */}
      <div className="lg:col-span-8 flex flex-col h-full gap-4">
        
        {/* TABS HEADER */}
        <div className="flex bg-white border border-slate-200 p-1">
          {['chat', 'docs', 'files'].map((tab) => (
             <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)} 
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
             >
                {tab === 'chat' && <MessageSquare size={14} />}
                {tab === 'docs' && <PenTool size={14} />}
                {tab === 'files' && <Shield size={14} />}
                {tab === 'chat' ? 'Secure Comms' : tab === 'docs' ? 'Contract Sign' : 'Data Vault'}
             </button>
          ))}
        </div>

        {/* CONTENT AREA */}
        <HUDPanel className="flex-1" title={activeTab === 'chat' ? 'Encrypted Channel // US-EAST' : activeTab === 'docs' ? 'Legal Protocols' : 'Asset Storage'}>
           
           {activeTab === 'chat' && (
             <div className="flex flex-col h-full">
               <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30 custom-scrollbar">
                 {messages.length === 0 && (
                    <div className="flex items-center justify-center h-full opacity-50">
                        <Loader2 className="animate-spin text-slate-400" />
                    </div>
                 )}
                 {messages.map(msg => <ChatMessage key={msg.id} msg={msg} />)}
                 <div ref={chatEndRef} />
               </div>
               
               {/* Quick Actions */}
               <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
                  <button onClick={() => setMessage("Let's schedule a sync.")} className="px-3 py-1 bg-slate-50 border border-slate-200 text-[9px] font-bold uppercase text-slate-500 hover:text-blue-600 hover:border-blue-400 transition-colors">Request Sync</button>
                  <button onClick={() => setMessage("Please review the latest docs.")} className="px-3 py-1 bg-slate-50 border border-slate-200 text-[9px] font-bold uppercase text-slate-500 hover:text-blue-600 hover:border-blue-400 transition-colors">Request Review</button>
                  <button onClick={() => setMessage("Generate summary.")} className="px-3 py-1 bg-blue-50 border border-blue-100 text-[9px] font-bold uppercase text-blue-600 hover:bg-blue-100 transition-colors">AI Summary</button>
               </div>

               {/* Input Area */}
               <div className="p-4 bg-white border-t border-slate-200 flex gap-3">
                 <button className="p-3 text-slate-400 hover:text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-100 transition-all"><Paperclip size={18} /></button>
                 <input 
                   type="text" 
                   value={message}
                   onChange={(e) => setMessage(e.target.value)}
                   onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                   disabled={isSending}
                   placeholder={isSending ? "ENCRYPTING TRANSMISSION..." : "TYPE MESSAGE TO ENCRYPT..."} 
                   className="flex-1 bg-slate-50 border border-slate-200 px-4 outline-none font-mono text-xs focus:border-blue-500 transition-colors placeholder:text-slate-400 disabled:opacity-50"
                 />
                 <button 
                   onClick={handleSend}
                   disabled={isSending}
                   className="bg-blue-600 text-white px-6 font-black uppercase text-[10px] tracking-widest hover:bg-blue-500 shadow-md transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                 >
                   {isSending ? <RefreshCw size={12} className="animate-spin" /> : <Send size={12} />}
                   Send
                 </button>
               </div>
             </div>
           )}

           {activeTab === 'docs' && (
             <div className="p-6 bg-slate-50/50 h-full flex flex-col">
               <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar">
                 {isLoading ? (
                    <div className="flex items-center justify-center h-full text-slate-400 font-mono text-xs animate-pulse">ESTABLISHING CONNECTION...</div>
                 ) : docs.length === 0 ? (
                    <div className="text-center p-12 text-slate-400 font-mono text-xs">NO PROTOCOLS FOUND</div>
                 ) : (
                    docs.map(doc => <DocumentRow key={doc.id} doc={doc} onSign={handleSignDocument} />)
                 )}
               </div>
               <div className="mt-6 pt-4 border-t border-slate-200 flex items-center gap-3 text-[10px] text-slate-400 font-mono">
                 <ShieldCheck size={14} className="text-emerald-500" />
                 ALL SIGNATURES SECURED VIA SHA-256 ENCRYPTION
               </div>
             </div>
           )}

           {activeTab === 'files' && (
             <div className="p-6 h-full flex flex-col">
               <div 
                 onClick={() => fileInputRef.current?.click()}
                 className="border-2 border-dashed border-slate-300 bg-slate-50 p-8 flex flex-col items-center justify-center mb-6 hover:border-blue-500 hover:bg-blue-50/30 transition-all cursor-pointer group"
               >
                   <Upload size={24} className="text-slate-400 group-hover:text-blue-600 mb-3 transition-colors" />
                   <div className="text-xs font-black uppercase text-slate-500 group-hover:text-blue-600 transition-colors">Upload Secure Asset</div>
               </div>
               <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
               
               <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-2">
                 {files.map(file => (
                   <div key={file.id} className="flex items-center justify-between p-3 border border-slate-200 bg-white hover:border-blue-400 transition-colors group">
                     <div className="flex items-center gap-3">
                       <File size={16} className="text-slate-400 group-hover:text-blue-500" />
                       <div>
                         <div className="text-xs font-bold text-slate-900">{file.name}</div>
                         <div className="text-[9px] font-mono text-slate-400">{file.size} • {file.uploaded}</div>
                       </div>
                     </div>
                     <button className="text-slate-400 hover:text-blue-600"><Download size={14} /></button>
                   </div>
                 ))}
               </div>
             </div>
           )}

        </HUDPanel>
      </div>

      {/* RIGHT: INFO & LOGS */}
      <div className="lg:col-span-4 flex flex-col gap-6">
         
         <HUDPanel title="Evolution Log">
           <div className="p-6">
             <EvolutionLog />
             <button className="w-full mt-6 py-2 border border-slate-200 text-[10px] font-black uppercase text-slate-500 hover:text-blue-600 hover:border-blue-600 transition-all">View Full Audit</button>
           </div>
         </HUDPanel>

         <HUDPanel title="Reputation" className="flex-1">
           <div className="p-6 space-y-4">
             {VERIFIED_FEEDBACK.map((fb, i) => (
               <div key={i} className="bg-slate-50 p-4 border border-slate-100 relative group">
                 <div className="flex justify-between items-start mb-2">
                   <div className="text-[10px] font-black uppercase text-slate-900">{fb.user}</div>
                   <div className="flex">{[...Array(fb.rating)].map((_, j) => <Star key={j} size={8} className="fill-amber-400 text-amber-400" />)}</div>
                 </div>
                 <p className="text-[10px] text-slate-600 italic leading-relaxed">"{fb.comment}"</p>
                 <div className="absolute top-0 right-0 w-1 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
               </div>
             ))}
           </div>
           <div className="mt-auto p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="text-[10px] font-black uppercase tracking-widest">Trust Score</div>
              <div className="text-xl font-black text-blue-400">98/100</div>
           </div>
         </HUDPanel>

         {/* System Logs Quick Access */}
         <HUDPanel title="System Logs">
           <button 
             onClick={() => setIsLogsOpen(true)}
             className="w-full p-6 bg-gradient-to-br from-slate-900 to-blue-900 text-white hover:from-slate-800 hover:to-blue-800 transition-all flex items-center justify-between group"
           >
             <div className="flex items-center gap-3">
               <Terminal size={20} className="text-blue-400" />
               <div className="text-left">
                 <p className="text-xs font-black uppercase">Backend Monitoring</p>
                 <p className="text-[9px] text-slate-400 font-mono mt-0.5">Click to view logs</p>
               </div>
             </div>
             <Activity size={16} className="text-blue-400 animate-pulse" />
           </button>
         </HUDPanel>

      </div>

      {/* System Logs Modal Panel */}
      <SystemLogsPanel isOpen={isLogsOpen} onClose={() => setIsLogsOpen(false)} />
    </div>
  );
};