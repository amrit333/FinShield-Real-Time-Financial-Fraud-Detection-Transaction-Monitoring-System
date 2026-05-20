'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Menu, Search, X } from 'lucide-react';
import { useToast } from './toast-provider';

interface TopbarProps {
  onMenuToggle: () => void;
}

interface Notification {
  id: number;
  type: 'danger' | 'warning' | 'safe';
  text: string;
  time: string;
  unread: boolean;
}

export default function Topbar({ onMenuToggle }: TopbarProps) {
  const pathname = usePathname();
  const { showToast } = useToast();
  
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, type: 'danger', text: 'Electricity Bill SMS scams are rising in your region.', time: '10 mins ago', unread: true },
    { id: 2, type: 'warning', text: 'Suspicious Login: Login attempt blocked from Chennai, India.', time: '2 hours ago', unread: true },
    { id: 3, type: 'safe', text: 'System Update: Shield database updated to v4.82.', time: '1 day ago', unread: true }
  ]);

  const notifRef = useRef<HTMLDivElement>(null);

  // Close notifications panel when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Determine Title based on current route
  const getPageTitle = () => {
    switch (pathname) {
      case '/': return 'Home';
      case '/dashboard': return 'Dashboard';
      case '/scan': return 'AI Scanning Engine';
      case '/education': return 'Scam Threat Center';
      case '/reports': return 'Report Fraud Center';
      case '/admin': return 'Compliance Panel';
      case '/settings': return 'Settings';
      default: return 'FinShield';
    }
  };

  const handleClearAll = () => {
    setNotifications([]);
    showToast('All notifications dismissed.', 'info');
    setIsNotifOpen(false);
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="h-16 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-6">
      
      {/* LEFT CONTENT: MOBILE TOGGLE & TITLE */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="p-2 -ml-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 lg:hidden rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-extrabold font-heading text-slate-900 dark:text-white">
          {getPageTitle()}
        </h1>
      </div>

      {/* CENTER CONTENT: MOCK GLOBAL SEARCH */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search transactions, scam alerts, guides..."
            className="w-full bg-slate-100/50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/80 text-slate-800 dark:text-slate-100 text-xs pl-10 pr-4 py-2.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      {/* RIGHT CONTENT: NOTIFICATIONS & PROFILE */}
      <div className="flex items-center gap-3">
        {/* NOTIFICATIONS PANEL */}
        <div className="relative" ref={notifRef}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors relative cursor-pointer"
            aria-label="View alerts"
          >
            <Bell className="w-5 h-5" />
            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold"
                >
                  {unreadCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <AnimatePresence>
            {isNotifOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2.5 w-80 max-w-[calc(100vw-2rem)] bg-white/95 dark:bg-slate-900/95 border border-slate-200/85 dark:border-slate-800 rounded-2xl shadow-xl z-50 overflow-hidden backdrop-blur-lg"
              >
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900">
                  <span className="font-bold text-xs text-slate-900 dark:text-slate-100">Security Alerts</span>
                  {notifications.length > 0 && (
                    <button
                      onClick={handleClearAll}
                      className="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Dismiss All
                    </button>
                  )}
                </div>
                
                <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <li className="p-8 text-center text-xs text-slate-400 dark:text-slate-500 italic">
                      No active notifications
                    </li>
                  ) : (
                    notifications.map((notif) => (
                      <li
                        key={notif.id}
                        className={`p-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 flex items-start gap-3 transition-colors ${
                          notif.unread ? 'bg-blue-50/15 dark:bg-blue-900/5' : ''
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          notif.type === 'danger' 
                            ? 'bg-rose-500' 
                            : notif.type === 'warning' 
                            ? 'bg-amber-500' 
                            : 'bg-emerald-500'
                        }`}></span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                            {notif.text}
                          </p>
                          <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5 block">
                            {notif.time}
                          </span>
                        </div>
                      </li>
                    ))
                  )}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* PROFILE PICTURE */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="w-8 h-8 rounded-full overflow-hidden border border-slate-200/80 dark:border-slate-900 cursor-pointer"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
            alt="Profile Avatar"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </header>
  );
}
