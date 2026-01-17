

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useDropzone } from 'react-dropzone';
import {
  Github,
  FileText,
  Table,
  Sparkles,
  Loader2,
  CheckCircle2,
  XCircle,
  Download,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import { useDataIngestion } from '@/hooks/useDataIngestion';
import { formatCurrency, formatPercentage } from '@/utils/dataIngestion';



const HUDPanel: React.FC<{
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}> = ({ children, title, subtitle, className = '' }) => (
  <div className={`bg-white border border-slate-200 relative overflow-hidden ${className}`}>

    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-slate-900 z-10" />
    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-slate-900 z-10" />
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-slate-900 z-10" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-slate-900 z-10" />

    {(title || subtitle) && (
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div>
          {title && (
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 block">
              {title}
            </span>
          )}
          {subtitle && (
            <span className="text-[9px] font-mono text-slate-400 block mt-0.5">
              {subtitle}
            </span>
          )}
        </div>
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-slate-300 rounded-full" />
          <div className="w-1 h-1 bg-slate-300 rounded-full" />
        </div>
      </div>
    )}
    <div className="p-6">{children}</div>
  </div>
);

const HUDButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
}> = ({ children, onClick, disabled, variant = 'primary', loading }) => {
  const variants = {
    primary: 'bg-slate-900 text-white hover:bg-blue-600',
    secondary: 'bg-white text-slate-900 border border-slate-200 hover:border-blue-600',
    danger: 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`px-4 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]}`}
    >
      {loading && <Loader2 size={14} className="animate-spin" />}
      {children}
    </button>
  );
};



export default function DataIngestionDemo() {
  const {
    analyzeGitHubRepo,
    parseDocumentFile,
    processExcelFile,
    githubResult,
    githubLoading,
    githubError,
    documentResult,
    documentLoading,
    documentError,
    excelResult,
    excelLoading,
    excelError,
    clearAll,
    exportAsJSON,
  } = useDataIngestion();

  const [githubUrl, setGithubUrl] = useState('');
  const [activeTab, setActiveTab] = useState<'github' | 'pdf' | 'excel'>('github');



  const handleGitHubAnalysis = async () => {
    if (!githubUrl.trim()) return;
    await analyzeGitHubRepo(githubUrl);
  };



  const { getRootProps: getPdfRootProps, getInputProps: getPdfInputProps, isDragActive: isPdfDragActive } = useDropzone({
    onDrop: async (files) => {
      if (files[0]) {
        await parseDocumentFile(files[0]);
      }
    },
    accept: { 'application/pdf': ['.pdf'] },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false,
  });



  const { getRootProps: getExcelRootProps, getInputProps: getExcelInputProps, isDragActive: isExcelDragActive } = useDropzone({
    onDrop: async (files) => {
      if (files[0]) {
        await processExcelFile(files[0]);
      }
    },
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'text/csv': ['.csv'],
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false,
  });



  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto space-y-6">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-black uppercase tracking-tighter text-slate-900 mb-2">
            Data Ingestion System
          </h1>
          <p className="text-sm font-mono text-slate-500 uppercase tracking-widest">
            AI-Powered Analysis Engine
          </p>
        </div>

        <div className="flex gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('github')}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'github'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-400 hover:text-slate-900'
              }`}
          >
            <Github size={16} className="inline mr-2" />
            GitHub
          </button>
          <button
            onClick={() => setActiveTab('pdf')}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'pdf'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-400 hover:text-slate-900'
              }`}
          >
            <FileText size={16} className="inline mr-2" />
            PDF Document
          </button>
          <button
            onClick={() => setActiveTab('excel')}
            className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${activeTab === 'excel'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-slate-400 hover:text-slate-900'
              }`}
          >
            <Table size={16} className="inline mr-2" />
            Excel/CSV
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'github' && (
            <motion.div
              key="github"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <HUDPanel title="GitHub Repository Analysis" subtitle="Analyze code quality and tech stack">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                      <span className="w-1 h-2 bg-blue-600"></span>
                      Repository URL
                    </label>
                    <input
                      type="text"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/facebook/react"
                      className="w-full bg-slate-50 border border-slate-200 px-4 py-3 outline-none font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white transition-all"
                      disabled={githubLoading}
                    />
                  </div>

                  <HUDButton
                    onClick={handleGitHubAnalysis}
                    loading={githubLoading}
                    disabled={!githubUrl.trim()}
                  >
                    <Sparkles size={14} />
                    Analyze Repository
                  </HUDButton>

                  {githubError && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-600">
                      <AlertCircle size={16} />
                      <span className="text-xs font-mono">{githubError}</span>
                    </div>
                  )}

                  {githubResult && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-6 space-y-4 p-4 bg-slate-50 border border-slate-200"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-sm font-black uppercase text-slate-900">
                            {githubResult.repository}
                          </h3>
                          <p className="text-xs font-mono text-slate-500 mt-1">
                            {githubResult.description}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-black text-blue-600">
                            {githubResult.qualityScore}
                          </div>
                          <div className="text-[9px] font-mono text-slate-400 uppercase">
                            Quality Score
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                        <div>
                          <div className="text-xs font-black uppercase text-slate-400">Stars</div>
                          <div className="text-lg font-bold text-slate-900">{githubResult.stars.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-xs font-black uppercase text-slate-400">Forks</div>
                          <div className="text-lg font-bold text-slate-900">{githubResult.forks.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-xs font-black uppercase text-slate-400">Issues</div>
                          <div className="text-lg font-bold text-slate-900">{githubResult.openIssues}</div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200">
                        <div className="text-xs font-black uppercase text-slate-400 mb-2">
                          Top Languages
                        </div>
                        <div className="space-y-2">
                          {githubResult.languages.map((lang) => (
                            <div key={lang.name} className="flex items-center gap-2">
                              <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: lang.color }}
                              />
                              <span className="text-xs font-mono text-slate-900 flex-1">
                                {lang.name}
                              </span>
                              <span className="text-xs font-bold text-slate-600">
                                {lang.percentage}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200 flex items-center gap-2 text-xs">
                        {githubResult.hasReadme ? (
                          <>
                            <CheckCircle2 size={14} className="text-emerald-600" />
                            <span className="font-mono text-emerald-600">README Present</span>
                          </>
                        ) : (
                          <>
                            <XCircle size={14} className="text-red-600" />
                            <span className="font-mono text-red-600">No README</span>
                          </>
                        )}
                        {githubResult.license && (
                          <>
                            <span className="mx-2 text-slate-300">•</span>
                            <span className="font-mono text-slate-600">
                              License: {githubResult.license}
                            </span>
                          </>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
              </HUDPanel>
            </motion.div>
          )}

          {activeTab === 'pdf' && (
            <motion.div
              key="pdf"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <HUDPanel title="PDF Document Parser" subtitle="Extract business metrics from documents">
                <div className="space-y-4">
                  <div
                    {...getPdfRootProps()}
                    className={`border-2 border-dashed p-8 text-center transition-all cursor-pointer ${isPdfDragActive
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-slate-200 bg-slate-50 hover:border-blue-400'
                      }`}
                  >
                    <input {...getPdfInputProps()} />
                    <FileText size={48} className="mx-auto mb-4 text-slate-400" />
                    <p className="text-xs font-black uppercase tracking-widest text-slate-600">
                      {isPdfDragActive ? 'Drop PDF here' : 'Drag & drop PDF or click to browse'}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400 mt-2">
                      Maximum size: 10MB
                    </p>
                  </div>

                  {documentLoading && (
                    <div className="flex items-center justify-center gap-2 p-4 bg-blue-50 border border-blue-200">
                      <Loader2 size={16} className="animate-spin text-blue-600" />
                      <span className="text-xs font-mono text-blue-600">
                        AI is analyzing document...
                      </span>
                    </div>
                  )}

                  {documentError && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-600">
                      <AlertCircle size={16} />
                      <span className="text-xs font-mono">{documentError}</span>
                    </div>
                  )}

                  {documentResult && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-6 space-y-4 p-4 bg-slate-50 border border-slate-200"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-sm font-black uppercase text-slate-900">
                            {documentResult.fileName}
                          </h3>
                          <p className="text-[10px] font-mono text-slate-400 mt-1">
                            Confidence: {documentResult.confidence}%
                          </p>
                        </div>
                        <CheckCircle2 size={24} className="text-emerald-600" />
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <div className="p-4 bg-white border border-slate-200">
                          <div className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">
                            Valuation
                          </div>
                          <div className="text-2xl font-black text-blue-600">
                            {formatCurrency(documentResult.valuation)}
                          </div>
                        </div>

                        <div className="p-4 bg-white border border-slate-200">
                          <div className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">
                            Market Size
                          </div>
                          <div className="text-2xl font-black text-emerald-600">
                            {formatCurrency(documentResult.marketSize)}
                          </div>
                        </div>

                        <div className="p-4 bg-white border border-slate-200">
                          <div className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">
                            Burn Rate (Monthly)
                          </div>
                          <div className="text-2xl font-black text-red-600">
                            {formatCurrency(documentResult.burnRate)}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </HUDPanel>
            </motion.div>
          )}

          {activeTab === 'excel' && (
            <motion.div
              key="excel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <HUDPanel title="Excel/CSV Processor" subtitle="Analyze financial data and metrics">
                <div className="space-y-4">
                  <div
                    {...getExcelRootProps()}
                    className={`border-2 border-dashed p-8 text-center transition-all cursor-pointer ${isExcelDragActive
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-slate-200 bg-slate-50 hover:border-blue-400'
                      }`}
                  >
                    <input {...getExcelInputProps()} />
                    <Table size={48} className="mx-auto mb-4 text-slate-400" />
                    <p className="text-xs font-black uppercase tracking-widest text-slate-600">
                      {isExcelDragActive ? 'Drop file here' : 'Drag & drop Excel/CSV or click to browse'}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400 mt-2">
                      Supported: .xlsx, .xls, .csv | Maximum size: 5MB
                    </p>
                  </div>

                  {excelLoading && (
                    <div className="flex items-center justify-center gap-2 p-4 bg-blue-50 border border-blue-200">
                      <Loader2 size={16} className="animate-spin text-blue-600" />
                      <span className="text-xs font-mono text-blue-600">
                        Processing data...
                      </span>
                    </div>
                  )}

                  {excelError && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-600">
                      <AlertCircle size={16} />
                      <span className="text-xs font-mono">{excelError}</span>
                    </div>
                  )}

                  {excelResult && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-6 space-y-4 p-4 bg-slate-50 border border-slate-200"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-sm font-black uppercase text-slate-900">
                            {excelResult.fileName}
                          </h3>
                          <p className="text-[10px] font-mono text-slate-400 mt-1">
                            {excelResult.totalRows} rows × {excelResult.totalColumns} columns
                          </p>
                        </div>
                        <CheckCircle2 size={24} className="text-emerald-600" />
                      </div>

                      <div className="p-3 bg-blue-50 border border-blue-200">
                        <p className="text-xs font-mono text-blue-900">{excelResult.summary}</p>
                      </div>

                      {excelResult.revenueData && (
                        <div className="p-4 bg-white border border-slate-200">
                          <div className="text-xs font-black uppercase text-slate-400 mb-3">
                            Revenue Data
                          </div>
                          <div className="space-y-1 max-h-32 overflow-y-auto">
                            {excelResult.revenueData.map((item, i) => (
                              <div key={i} className="flex justify-between text-xs font-mono">
                                <span className="text-slate-600">{item.month}</span>
                                <span className="text-slate-900 font-bold">
                                  {formatCurrency(item.revenue)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {excelResult.userData && (
                        <div className="p-4 bg-white border border-slate-200">
                          <div className="text-xs font-black uppercase text-slate-400 mb-3">
                            User Data
                          </div>
                          <div className="space-y-1 max-h-32 overflow-y-auto">
                            {excelResult.userData.map((item, i) => (
                              <div key={i} className="flex justify-between text-xs font-mono">
                                <span className="text-slate-600">{item.month}</span>
                                <span className="text-slate-900 font-bold">
                                  {item.users.toLocaleString()} users
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              </HUDPanel>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-4 justify-center">
          <HUDButton onClick={clearAll} variant="danger">
            <Trash2 size={14} />
            Clear All
          </HUDButton>
          <HUDButton onClick={exportAsJSON} variant="secondary">
            <Download size={14} />
            Export JSON
          </HUDButton>
        </div>
      </div>
    </div>
  );
}
