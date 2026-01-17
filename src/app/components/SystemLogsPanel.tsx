import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  X, 
  Trash2, 
  RefreshCw, 
  CheckCircle, 
  AlertCircle, 
  Info,
  AlertTriangle,
  Zap,
  Activity
} from "lucide-react";
import { projectId, publicAnonKey } from '/utils/supabase/info';

const SERVER_URL = `https://${projectId}.supabase.co/functions/v1/make-server-1a93d248`;

interface LogEntry {
  id: string;
  timestamp: string;
  level: "INFO" | "SUCCESS" | "WARNING" | "ERROR" | "SYSTEM";
  category: string;
  message: string;
  details?: string;
}

interface SystemLogsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SystemLogsPanel({ isOpen, onClose }: SystemLogsPanelProps) {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchLogs = async () => {
    try {
      const response = await fetch(`${SERVER_URL}/logs`, {
        headers: { 'Authorization': `Bearer ${publicAnonKey}` }
      });
      if (response.ok) {
        const data = await response.json();
        setLogs(data);
      }
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    }
  };

  const clearOldLogs = async () => {
    setIsLoading(true);
    try {
      await fetch(`${SERVER_URL}/logs/old`, { 
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${publicAnonKey}` }
      });
      await fetchLogs();
    } catch (error) {
      console.error('Failed to clear logs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchLogs();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && autoRefresh) {
      const interval = setInterval(fetchLogs, 3000);
      return () => clearInterval(interval);
    }
  }, [isOpen, autoRefresh]);

  const getLevelIcon = (level: LogEntry['level']) => {
    switch (level) {
      case 'SUCCESS':
        return <CheckCircle size={14} className="text-emerald-400" />;
      case 'ERROR':
        return <AlertCircle size={14} className="text-red-400" />;
      case 'WARNING':
        return <AlertTriangle size={14} className="text-yellow-400" />;
      case 'SYSTEM':
        return <Zap size={14} className="text-blue-400" />;
      default:
        return <Info size={14} className="text-slate-400" />;
    }
  };

  const getLevelColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'SUCCESS':
        return 'text-emerald-400';
      case 'ERROR':
        return 'text-red-400';
      case 'WARNING':
        return 'text-yellow-400';
      case 'SYSTEM':
        return 'text-blue-400';
      default:
        return 'text-slate-400';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: false 
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-end justify-end p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: 500, y: 0 }}
            animate={{ x: 0, y: 0 }}
            exit={{ x: 500, y: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-950 border border-blue-900/30 w-full max-w-3xl h-[80vh] flex flex-col shadow-[0_0_100px_rgba(37,99,235,0.3)]"
          >
            {/* HEADER */}
            <div className="bg-slate-900 border-b border-blue-900/30 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600/20 border border-blue-500 flex items-center justify-center">
                  <Terminal size={20} className="text-blue-400" />
                </div>
                <div>
                  <h2 className="text-white font-black uppercase text-sm tracking-tight">
                    System <span className="text-blue-400">Logs</span>
                  </h2>
                  <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                    // Real-time Backend Monitoring
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Auto-refresh toggle */}
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`p-2 transition-all ${
                    autoRefresh 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                  title="Auto-refresh (3s)"
                >
                  <Activity size={16} className={autoRefresh ? 'animate-pulse' : ''} />
                </button>

                {/* Manual refresh */}
                <button
                  onClick={fetchLogs}
                  disabled={isLoading}
                  className="p-2 bg-slate-800 text-slate-400 hover:bg-slate-700 transition-all disabled:opacity-50"
                  title="Refresh logs"
                >
                  <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
                </button>

                {/* Clear old logs */}
                <button
                  onClick={clearOldLogs}
                  disabled={isLoading}
                  className="p-2 bg-slate-800 text-slate-400 hover:bg-red-900/50 hover:text-red-400 transition-all disabled:opacity-50"
                  title="Clear old logs (7+ days)"
                >
                  <Trash2 size={16} />
                </button>

                {/* Close */}
                <button
                  onClick={onClose}
                  className="p-2 bg-slate-800 text-slate-400 hover:bg-red-900/50 hover:text-red-400 transition-all"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* LOGS CONTAINER */}
            <div className="flex-1 overflow-y-auto bg-slate-950 p-4 space-y-2 font-mono text-xs">
              {logs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-600">
                  <Terminal size={48} className="mb-4 opacity-30" />
                  <p className="text-sm uppercase tracking-wider">No logs available</p>
                  <p className="text-[10px] mt-2">System events will appear here</p>
                </div>
              ) : (
                logs.map((log, index) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.02 }}
                    className={`p-3 border-l-2 bg-slate-900/50 hover:bg-slate-900 transition-colors ${
                      log.level === 'ERROR' 
                        ? 'border-red-500' 
                        : log.level === 'WARNING' 
                        ? 'border-yellow-500' 
                        : log.level === 'SUCCESS'
                        ? 'border-emerald-500'
                        : log.level === 'SYSTEM'
                        ? 'border-blue-500'
                        : 'border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">{getLevelIcon(log.level)}</div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-slate-500 text-[10px]">
                            {formatTime(log.timestamp)}
                          </span>
                          <span className={`font-bold ${getLevelColor(log.level)}`}>
                            {log.level}
                          </span>
                          <span className="text-blue-400 text-[10px] uppercase tracking-wider">
                            [{log.category}]
                          </span>
                        </div>
                        
                        <p className="text-white leading-relaxed break-words">
                          {log.message}
                        </p>
                        
                        {log.details && (
                          <p className="text-slate-500 text-[10px] mt-2 leading-relaxed break-all">
                            {log.details}
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* FOOTER */}
            <div className="bg-slate-900 border-t border-blue-900/30 p-3 flex items-center justify-between text-[10px] text-slate-500 font-mono uppercase">
              <span>Total Logs: {logs.length}</span>
              <span>
                {autoRefresh ? (
                  <span className="text-emerald-400">● Auto-refresh ON</span>
                ) : (
                  <span className="text-slate-600">○ Auto-refresh OFF</span>
                )}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
