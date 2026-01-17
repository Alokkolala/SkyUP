import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, Rocket } from "lucide-react";
import { useSky } from "@/app/context/SkyContext";

interface CreateStartupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateStartupModal: React.FC<CreateStartupModalProps> = ({ isOpen, onClose }) => {
  const { addProject } = useSky();
  const [formData, setFormData] = useState({
    name: "",
    category: "Tech",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    addProject({
        name: formData.name,
        category: formData.category,
        description: formData.description,
        stage: "Seed",
        founded: new Date().getFullYear().toString()
    });
    
    setFormData({ name: "", category: "Tech", description: "" });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-white border border-blue-100 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-blue-50 bg-blue-50/30">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-600 flex items-center justify-center text-white rounded-sm shadow-md">
                        <Rocket size={16} />
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">Initiate Protocol</h3>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-red-500 transition-colors">
                    <X size={20} />
                </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                        <span className="w-1 h-3 bg-blue-600"></span> Project Codename
                    </label>
                    <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full p-3 bg-white border border-slate-200 focus:border-blue-500 outline-none font-mono text-sm text-slate-900 placeholder:text-slate-300 transition-all rounded-sm shadow-sm"
                        placeholder="ENTER DESIGNATION..."
                        autoFocus
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                        <span className="w-1 h-3 bg-blue-600"></span> Sector Classification
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {['Tech', 'Eco', 'Health', 'Design', 'Fintech', 'Energy'].map(cat => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, category: cat }))}
                                className={`
                                    p-2 text-[10px] font-bold uppercase tracking-widest border transition-all
                                    ${formData.category === cat 
                                        ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                                        : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300'}
                                `}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                        <span className="w-1 h-3 bg-blue-600"></span> Mission Brief
                    </label>
                    <textarea 
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="w-full p-3 bg-white border border-slate-200 focus:border-blue-500 outline-none font-mono text-sm text-slate-900 placeholder:text-slate-300 min-h-[100px] resize-none transition-all rounded-sm shadow-sm"
                        placeholder="OBJECTIVE PARAMETERS..."
                    />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                    <button 
                        type="button" 
                        onClick={onClose}
                        className="px-6 py-3 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 border border-transparent hover:border-slate-200 transition-all"
                    >
                        Abort
                    </button>
                    <button 
                        type="submit"
                        className="px-8 py-3 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest hover:bg-blue-500 transition-all flex items-center gap-2 shadow-lg shadow-blue-200/50"
                    >
                        <Check size={14} /> Launch
                    </button>
                </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};