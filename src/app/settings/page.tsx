'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  Settings, 
  Moon, 
  Sun, 
  ShieldCheck, 
  Users, 
  Play,
  Save,
  Plus,
  Trash2
} from 'lucide-react';
import { useToast } from '@/components/toast-provider';

interface Guardian {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', damping: 20 }
  }
};

export default function SettingsPage() {
  const { showToast } = useToast();
  
  const [theme, setTheme] = useState('light');
  const [isInterceptEnabled, setIsInterceptEnabled] = useState(true);

  const [guardians, setGuardians] = useState<Guardian[]>([
    { id: '1', name: 'Robert Jenkins', phone: '+91 90812 77112', relationship: 'Spouse' },
    { id: '2', name: 'Emily Jenkins', phone: '+91 88271 90823', relationship: 'Daughter' }
  ]);
  
  const [newGuardianName, setNewGuardianName] = useState('');
  const [newGuardianPhone, setNewGuardianPhone] = useState('');
  const [newGuardianRelation, setNewGuardianRelation] = useState('Parent');

  useEffect(() => {
    const savedTheme = localStorage.getItem('finshield-theme') || 'light';
    setTheme(savedTheme);
  }, []);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('finshield-theme', nextTheme);
    
    const event = new CustomEvent('themeChange', { detail: { theme: nextTheme } });
    window.dispatchEvent(event);
    showToast(`Switched to ${nextTheme} theme.`, 'success');
  };

  const handleAddGuardian = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuardianName.trim() || !newGuardianPhone.trim()) {
      showToast('Please fill out all guardian fields.', 'warning');
      return;
    }

    const newGuardian: Guardian = {
      id: Math.random().toString(36).substring(2, 9),
      name: newGuardianName,
      phone: newGuardianPhone,
      relationship: newGuardianRelation
    };

    setGuardians((prev) => [...prev, newGuardian]);
    setNewGuardianName('');
    setNewGuardianPhone('');
    showToast(`${newGuardianName} added as emergency guardian!`, 'success');
  };

  const handleRemoveGuardian = (id: string) => {
    const target = guardians.find(g => g.id === id);
    setGuardians((prev) => prev.filter(g => g.id !== id));
    if (target) {
      showToast(`${target.name} removed from guardians list.`, 'info');
    }
  };

  const handleSimulateSMS = () => {
    showToast('Simulating SMS arrival in 2.5 seconds...', 'info');
    setTimeout(() => {
      showToast(
        'CRITICAL SMS INTERCEPTED: "Your HDFC credit card is suspended. Verify KYC urgently at hdfc-verify-sec.bit.ly"',
        'error'
      );
    }, 2500);
  };

  const handleSaveGuardians = () => {
    showToast('Emergency guardian contact settings saved.', 'success');
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      
      {/* HEADER */}
      <motion.div variants={cardVariants}>
        <h2 className="text-2xl font-bold tracking-tight font-heading text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Settings className="w-6 h-6 text-blue-600" />
          Shield Settings
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Configure device interception rules, toggle application themes, and add emergency family contacts.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT COLUMN: THEME & INTERCEPT RULES */}
        <div className="space-y-6">
          
          {/* THEME PREFERENCES */}
          <motion.div 
            variants={cardVariants}
            className="glass-card glow-border-blue p-6 rounded-2xl shadow-sm space-y-4"
          >
            <h3 className="text-sm font-bold font-heading text-slate-900 dark:text-slate-200 flex items-center gap-2">
              {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
              Appearance Mode
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Toggle between high-contrast light mode and sleek low-light dark mode options.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleToggleTheme}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold rounded-xl text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <span>Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode</span>
            </motion.button>
          </motion.div>

          {/* SMS INTERCEPTION EMULATION */}
          <motion.div 
            variants={cardVariants}
            className="glass-card glow-border-blue p-6 rounded-2xl shadow-sm space-y-4"
          >
            <h3 className="text-sm font-bold font-heading text-slate-900 dark:text-slate-200 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              SMS Interceptor Daemon
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              When enabled, FinShield analyzes inbound SMS contents in the background and flags phishing keywords in real time.
            </p>

            <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-900/80 rounded-xl">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Foreground Heuristics
              </span>
              
              {/* Toggle switcher pill */}
              <button
                onClick={() => {
                  setIsInterceptEnabled(!isInterceptEnabled);
                  showToast(
                    isInterceptEnabled ? 'Interception daemon disabled.' : 'Interception daemon enabled.',
                    'info'
                  );
                }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  isInterceptEnabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-800'
                }`}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="inline-block h-4 w-4 transform rounded-full bg-white ml-1"
                  animate={{ x: isInterceptEnabled ? 20 : 0 }}
                />
              </button>
            </div>

            {/* SIMULATE TEST TRIGGERS */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={handleSimulateSMS}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-rose-500/10 border border-rose-500/20 text-rose-500 hover:bg-rose-500/15 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Simulate Inbound Scam SMS</span>
              </motion.button>
            </div>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: FAMILY GUARDIAN SETTINGS */}
        <motion.div 
          variants={cardVariants}
          className="glass-card p-6 rounded-2xl shadow-sm space-y-6"
        >
          <div className="space-y-1">
            <h3 className="text-sm font-bold font-heading text-slate-900 dark:text-slate-200 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              Emergency Family Guardians
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              Guardians will receive urgent notifications if FinShield detects that you are visiting blocked phishing portals or entering high-risk OTP codes.
            </p>
          </div>

          {/* ACTIVE GUARDIANS LIST */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
              Configured Guardians:
            </h4>

            <div className="space-y-2 relative min-h-[40px]">
              <AnimatePresence mode="popLayout">
                {guardians.length === 0 ? (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-xs text-slate-400 italic"
                  >
                    No guardians added yet. Configure contacts below.
                  </motion.p>
                ) : (
                  guardians.map((guardian) => (
                    <motion.div 
                      key={guardian.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      className="p-3.5 bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-900/60 rounded-xl flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-800 dark:text-slate-100">{guardian.name}</span>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">
                          {guardian.relationship} &bull; <span className="font-mono">{guardian.phone}</span>
                        </p>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleRemoveGuardian(guardian.id)}
                        className="p-2 text-rose-500 hover:bg-rose-500/5 rounded-xl transition-colors cursor-pointer"
                        aria-label={`Remove ${guardian.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ADD GUARDIAN FORM */}
          <form onSubmit={handleAddGuardian} className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
              Add Emergency Contact:
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={newGuardianName}
                onChange={(e) => setNewGuardianName(e.target.value)}
                placeholder="Full Name"
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-200"
              />
              <input
                type="text"
                value={newGuardianPhone}
                onChange={(e) => setNewGuardianPhone(e.target.value)}
                placeholder="Phone Number"
                className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-200"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <select
                value={newGuardianRelation}
                onChange={(e) => setNewGuardianRelation(e.target.value)}
                className="w-full sm:w-auto bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-200"
              >
                <option value="Parent">Parent</option>
                <option value="Spouse">Spouse</option>
                <option value="Child">Child</option>
                <option value="Sibling">Sibling</option>
                <option value="Friend">Friend</option>
              </select>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Plus className="w-4.5 h-4.5" />
                <span>Add Contact</span>
              </motion.button>
            </div>
          </form>

          {/* SAVE BUTTON */}
          <div className="pt-2 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSaveGuardians}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 btn-gradient-blue text-xs font-bold uppercase tracking-wider rounded-xl shadow-md shadow-blue-600/10 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </motion.button>
          </div>
        </motion.div>

      </div>

    </motion.div>
  );
}
