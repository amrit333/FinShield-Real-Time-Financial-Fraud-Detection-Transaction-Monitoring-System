'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  BellRing, 
  ShieldAlert, 
  Info,
  Calendar,
  AlertTriangle,
  Search
} from 'lucide-react';
import { useToast } from '@/components/toast-provider';

interface AlertItem {
  id: number;
  type: 'danger' | 'warning' | 'info';
  category: string;
  title: string;
  message: string;
  time: string;
  region: string;
  active: boolean;
}

const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', damping: 20 }
  },
  exit: { 
    opacity: 0, 
    scale: 0.95,
    y: -10,
    transition: { duration: 0.18 }
  }
};

export default function AlertsPage() {
  const { showToast } = useToast();
  const [filterType, setFilterType] = useState<'all' | 'danger' | 'warning' | 'info'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [alerts, setAlerts] = useState<AlertItem[]>([
    {
      id: 1,
      type: 'danger',
      category: 'UPI Request Fraud',
      title: 'Active SBI UPI Request Baiting',
      message: 'Scammers are dispatching requests under the ID "REFUND_SBI_ONLINE" for exactly Rs. 24,999. Entering PIN will deduct money immediately.',
      time: '15 minutes ago',
      region: 'Delhi NCR, Maharashtra',
      active: true
    },
    {
      id: 2,
      type: 'warning',
      category: 'Fake Recruitment',
      title: 'WhatsApp Video Like Recruitment Calls',
      message: 'Unsolicited WhatsApp invites from +91 numbers claiming to represent global HR agencies, requesting users to likes clips and share account details.',
      time: '2 hours ago',
      region: 'Nationwide',
      active: true
    },
    {
      id: 3,
      type: 'danger',
      category: 'Phishing URLs',
      title: 'Fake Electricity Bill Suspension Links',
      message: 'Urgent SMS containing fake bit.ly urls threatening electric cut-offs at 10 PM. Clicking loads a malicious payment page.',
      time: '4 hours ago',
      region: 'Karnataka, Tamil Nadu',
      active: true
    },
    {
      id: 4,
      type: 'info',
      category: 'System Security',
      title: 'Global Database Signature Upgraded',
      message: 'FinShield signature index updated to v4.82. Registered 850+ new blacklisted UPI addresses and fake bank server hostnames.',
      time: '1 day ago',
      region: 'Global',
      active: false
    },
    {
      id: 5,
      type: 'warning',
      category: 'SIM Swap',
      title: 'SIM Upgrade Signal Block Scare',
      message: 'Calls from fake telecom executives claiming 4G cards will deactivate unless OTP is sent to upgrade to 5G. This is a hijack attempt.',
      time: '2 days ago',
      region: 'Mumbai, Pune',
      active: false
    }
  ]);

  const handleToggleMute = (id: number) => {
    setAlerts((prev) => 
      prev.map((a) => a.id === id ? { ...a, active: !a.active } : a)
    );
    const alertItem = alerts.find((a) => a.id === id);
    if (alertItem) {
      showToast(
        alertItem.active ? `Alert notifications paused.` : `Alert notifications enabled.`,
        'success'
      );
    }
  };

  const filteredAlerts = alerts.filter((alert) => {
    const matchesType = filterType === 'all' || alert.type === filterType;
    const matchesSearch = 
      alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-slide-in">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-heading text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <BellRing className="w-6 h-6 text-rose-500 animate-pulse" />
            Live Scam Alerts Feed
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Real-time feed of active regional scams and phishing templates reported across the network.
          </p>
        </div>

        {/* SEARCH & FILTERS INLINE */}
        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search feed..."
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 text-slate-900 dark:text-slate-100 text-xs pl-9 pr-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
            />
          </div>
          
          <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-xl w-full sm:w-auto shadow-sm">
            {(['all', 'danger', 'warning', 'info'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-colors whitespace-nowrap cursor-pointer ${
                  filterType === type
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {type === 'all' ? 'All' : type === 'danger' ? 'High' : type === 'warning' ? 'Medium' : 'Info'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* WARNING TOP BANNER CARD */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-rose-500/10 via-amber-500/5 to-transparent border border-rose-500/20 p-5 rounded-2xl flex gap-4 shadow-xl shadow-rose-500/5 animate-glow-pulse"
      >
        <ShieldAlert className="w-10 h-10 text-rose-500 shrink-0 mt-0.5" />
        <div className="space-y-1.5">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
            Critical Action Warning: Phishing Surge
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl">
            A nationwide campaign impersonating electric board utility providers is active. If you receive an SMS claiming your power grid will be cut off, do not click the link or call caller support immediately.
          </p>
        </div>
      </motion.div>

      {/* ALERTS FEED CONTAINER */}
      <motion.div 
        variants={listVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredAlerts.length === 0 ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-12 rounded-2xl text-center text-slate-500"
            >
              No live threat warning matches the query filters.
            </motion.div>
          ) : (
            filteredAlerts.map((alert) => {
              const Icon = 
                alert.type === 'danger' 
                  ? ShieldAlert 
                  : alert.type === 'warning' 
                  ? AlertTriangle 
                  : Info;
              
              const colorClass = 
                alert.type === 'danger'
                  ? 'bg-rose-500/10 text-rose-500 border-rose-500/20 dark:bg-rose-500/20 dark:text-rose-400 glow-border-purple'
                  : alert.type === 'warning'
                  ? 'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:bg-amber-500/20 dark:text-amber-400 glow-border-teal'
                  : 'bg-blue-500/10 text-blue-600 border-blue-500/20 dark:bg-blue-500/20 dark:text-blue-400 glow-border-blue';

              return (
                <motion.div 
                  key={alert.id}
                  variants={itemVariants}
                  layout
                  exit="exit"
                  className="glass-card p-5 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-4 transition-all"
                >
                  {/* Meta details & icon */}
                  <div className="flex gap-4 items-start">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                          {alert.category}
                        </span>
                        <span className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full"></span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 flex items-center gap-1 font-medium">
                          <Calendar className="w-3.5 h-3.5" />
                          {alert.time}
                        </span>
                      </div>
                      
                      <h4 className="text-sm font-bold font-heading text-slate-900 dark:text-slate-100">
                        {alert.title}
                      </h4>
                      
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl font-sans">
                        {alert.message}
                      </p>

                      <div className="text-[10px] bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-900/80 px-2 py-1 rounded-md inline-block text-slate-500 dark:text-slate-400 font-medium">
                        Affected Areas: <strong>{alert.region}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Pause/Mute buttons */}
                  <div className="shrink-0 flex items-center md:self-center">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleToggleMute(alert.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer
                        ${alert.active
                          ? 'bg-slate-900 border-slate-900 text-white dark:bg-white dark:border-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100'
                          : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
                        }`}
                    >
                      {alert.active ? 'Alert Active' : 'Alert Muted'}
                    </motion.button>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </motion.div>

    </div>
  );
}
