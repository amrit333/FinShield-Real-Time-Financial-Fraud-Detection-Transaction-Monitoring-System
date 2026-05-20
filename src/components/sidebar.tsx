'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Home, 
  LayoutDashboard, 
  ShieldAlert, 
  BookOpen, 
  AlertTriangle, 
  Settings, 
  Database 
} from 'lucide-react';

interface SidebarProps {
  onNavClick?: () => void;
}

export default function Sidebar({ onNavClick }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Scan Fraud', href: '/scan', icon: ShieldAlert },
    { name: 'Learn Safety', href: '/education', icon: BookOpen },
    { name: 'Report Scam', href: '/reports', icon: AlertTriangle },
    { name: 'Admin Console', href: '/admin', icon: Database },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md text-slate-800 dark:text-slate-100 flex flex-col h-full border-r border-slate-200/80 dark:border-slate-800/80">
      
      {/* BRAND HEADER */}
      <div className="p-6 border-b border-slate-200/60 dark:border-slate-800/60 flex items-center gap-3">
        <motion.div 
          whileHover={{ rotate: 10, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-gradient-blue p-2.5 rounded-xl shadow-lg shadow-blue-500/20"
        >
          <Shield className="w-5.5 h-5.5 text-white" />
        </motion.div>
        <span className="text-xl font-extrabold tracking-tight font-heading text-slate-900 dark:text-white">
          FinShield
        </span>
      </div>

      {/* NAVIGATION LINKS */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto relative">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onNavClick}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold tracking-wide uppercase transition-colors relative group"
            >
              {/* Sliding Active Pill Backing */}
              {isActive && (
                <motion.div
                  layoutId="sidebarActiveBackground"
                  className="absolute inset-0 bg-blue-500/10 dark:bg-blue-400/10 rounded-xl border border-blue-500/15 dark:border-blue-400/15"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}

              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className={`relative z-10 flex items-center gap-3 w-full
                  ${isActive 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-100'
                  }`}
              >
                <Icon className="w-4.5 h-4.5 shrink-0" />
                <span className="font-heading">{item.name}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* USER FOOTER CARD */}
      <div className="p-4 border-t border-slate-200/60 dark:border-slate-800/60">
        <motion.div 
          whileHover={{ y: -2 }}
          className="flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/40 p-3.5 border border-slate-200/40 dark:border-slate-900/40 rounded-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
            alt="Sarah Jenkins Profile"
            className="w-9 h-9 rounded-full object-cover ring-2 ring-blue-500/30 shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-extrabold truncate text-slate-900 dark:text-white">Sarah Jenkins</span>
            <span className="text-[10px] text-emerald-500 dark:text-emerald-400 font-bold flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full animate-pulse-slow"></span>
              Shield Active
            </span>
          </div>
        </motion.div>
      </div>
    </aside>
  );
}
