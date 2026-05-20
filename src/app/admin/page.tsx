'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, animate, Variants } from 'framer-motion';
import { 
  Database, 
  Download, 
  FileCheck, 
  Search,
  CheckCircle,
  AlertOctagon,
  Activity,
  ArrowUpRight,
  TrendingDown
} from 'lucide-react';
import { useToast } from '@/components/toast-provider';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface FlaggedRecord {
  id: string;
  source: string;
  type: string;
  target: string;
  threatScore: number;
  status: 'Pending Review' | 'Blacklisted' | 'False Positive';
  timestamp: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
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

interface MetricCounterProps {
  value: string;
  duration?: number;
  suffix?: string;
}

function MetricCounter({ value, duration = 1.5, suffix = '' }: MetricCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const isDecimal = value.includes('.');
    const numeric = parseFloat(value.replace(/,/g, ''));
    
    const controls = animate(0, numeric, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => {
        setDisplayValue(latest);
      }
    });

    return () => controls.stop();
  }, [value, duration]);

  const isDecimal = value.includes('.');
  const formatted = isDecimal 
    ? displayValue.toFixed(1)
    : Math.round(displayValue).toLocaleString();

  return <span>{formatted}{suffix}</span>;
}

export default function AdminConsole() {
  const { showToast } = useToast();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Pending Review' | 'Blacklisted' | 'False Positive'>('all');

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = [
    { label: 'Active Shield nodes', value: '4,821', desc: 'Syncing online nodes', icon: Activity, color: 'text-blue-500 bg-blue-500/10 glow-border-blue' },
    { label: 'Identified Scammers', value: '29,482', desc: 'UPI / numbers blacklisted', icon: Database, color: 'text-rose-500 bg-rose-500/10' },
    { label: 'Compliance Reviews', value: '98.9', suffix: '%', desc: 'SLA verification target', icon: FileCheck, color: 'text-emerald-500 bg-emerald-500/10 glow-border-teal' }
  ];

  const chartData = [
    { name: 'Mon', attempts: 1200 },
    { name: 'Tue', attempts: 980 },
    { name: 'Wed', attempts: 1400 },
    { name: 'Thu', attempts: 1100 },
    { name: 'Fri', attempts: 850 },
    { name: 'Sat', attempts: 600 },
    { name: 'Sun', attempts: 750 },
  ];

  const [records, setRecords] = useState<FlaggedRecord[]>([
    { id: 'TXN-9021', source: 'SMS Scan', type: 'Phishing URL', target: 'http://hdfc-verify-sec.bit.ly', threatScore: 95, status: 'Blacklisted', timestamp: '2026-05-20 09:12' },
    { id: 'TXN-8271', source: 'User Report', type: 'UPI Request', target: 'pay-online@upi', threatScore: 88, status: 'Pending Review', timestamp: '2026-05-20 08:44' },
    { id: 'TXN-7622', source: 'Call Logs', type: 'Scam Number', target: '+91 98877 66550', threatScore: 72, status: 'Pending Review', timestamp: '2026-05-20 07:15' },
    { id: 'TXN-5511', source: 'WhatsApp', type: 'Recruitment Bait', target: '+91 88990-11223', threatScore: 92, status: 'Blacklisted', timestamp: '2026-05-19 22:30' },
    { id: 'TXN-4190', source: 'SMS Scan', type: 'OTP Request', target: '+91 70012 34567', threatScore: 12, status: 'False Positive', timestamp: '2026-05-19 18:05' }
  ]);

  const auditTimeline = [
    { title: 'Global Database Synchronised', time: '10 mins ago', desc: 'Decentralized ledger node pulled 85 new hashes.' },
    { title: 'Compliance Report Transmitted', time: '2 hours ago', desc: 'Incident file dispatched to regional cyber safety cell.' },
    { title: 'System Security Audit Completed', time: '1 day ago', desc: 'No vulnerabilities or active logs leaks found.' }
  ];

  const handleDownload = (format: 'CSV' | 'JSON') => {
    showToast(`Downloading database registry logs in ${format} format...`, 'success');
    
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(records, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `finshield-flagged-logs.${format.toLowerCase()}`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleStatusChange = (id: string, newStatus: 'Blacklisted' | 'False Positive') => {
    setRecords((prev) => 
      prev.map((r) => r.id === id ? { ...r, status: newStatus } : r)
    );
    showToast(`Record ${id} status updated to ${newStatus}.`, 'success');
  };

  const filteredRecords = records.filter((r) => {
    const matchesSearch = 
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <motion.div variants={cardVariants}>
          <h2 className="text-2xl font-bold tracking-tight font-heading text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-600" />
            Compliance & Admin Panel
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            System logs, database audits, and flagged threat moderation controls.
          </p>
        </motion.div>

        {/* DOWNLOAD REPORTS */}
        <motion.div variants={cardVariants} className="flex gap-2 shrink-0">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleDownload('CSV')}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 dark:border-slate-800 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer bg-white dark:bg-slate-900"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleDownload('JSON')}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 dark:border-slate-800 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer bg-white dark:bg-slate-900"
          >
            <Download className="w-4 h-4" />
            <span>Export JSON</span>
          </motion.button>
        </motion.div>
      </div>

      {/* METRIC SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={idx} 
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm flex items-center gap-4 ${stat.color.includes('glow-border') ? stat.color.split(' ')[2] : ''}`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.color.split(' ').slice(0, 2).join(' ')}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white font-heading">
                  <MetricCounter value={stat.value} suffix={stat.suffix} />
                </span>
                <p className="text-[10px] uppercase font-bold tracking-wide text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* THREAT INDEX TRENDS CHART */}
        <motion.div 
          variants={cardVariants}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm lg:col-span-2 flex flex-col justify-between min-h-[300px]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold font-heading text-slate-800 dark:text-slate-200">
              Scam Attempts Moderated (Weekly Trend)
            </h3>
            <span className="text-xs text-rose-500 font-semibold flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5" /> -4.2% blockages
            </span>
          </div>

          <div className="w-full h-52">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:hidden" />
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" className="hidden dark:block" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                      border: 'none', 
                      borderRadius: '8px', 
                      fontSize: '11px',
                      color: '#f8fafc' 
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="attempts" 
                    stroke="#4F8CFF" 
                    strokeWidth={2.5} 
                    dot={{ r: 4 }} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                Loading charts component...
              </div>
            )}
          </div>
        </motion.div>

        {/* AUDIT TIMELINE LOGS */}
        <motion.div 
          variants={cardVariants}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col justify-between"
        >
          <h3 className="text-sm font-bold font-heading text-slate-800 dark:text-slate-200 mb-4">
            Security Audit Trail
          </h3>

          <div className="space-y-4 flex-1">
            {auditTimeline.map((log, idx) => (
              <div key={idx} className="flex gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 shrink-0"></span>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{log.title}</h4>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-medium shrink-0">{log.time}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal font-sans">{log.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* FLAGGED AUDIT RECORDS TABLE */}
      <motion.div 
        variants={cardVariants}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4"
      >
        
        {/* Moderation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-sm font-bold font-heading text-slate-900 dark:text-slate-200">
            Audit Moderation Queue
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search queue..."
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-xs pl-9 pr-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            <div className="flex bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-1 rounded-xl w-full sm:w-auto">
              {(['all', 'Pending Review', 'Blacklisted', 'False Positive'] as const).map((stat) => (
                <button
                  key={stat}
                  onClick={() => setStatusFilter(stat)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-colors whitespace-nowrap cursor-pointer ${
                    statusFilter === stat
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-slate-200'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {stat === 'all' ? 'All' : stat.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Queue Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-900 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                <th className="pb-3 font-semibold">Incident ID</th>
                <th className="pb-3 font-semibold">Origin</th>
                <th className="pb-3 font-semibold">Type</th>
                <th className="pb-3 font-semibold">Flagged Identifier</th>
                <th className="pb-3 font-semibold">Threat Score</th>
                <th className="pb-3 font-semibold">Moderate Status</th>
                <th className="pb-3 font-semibold text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              <AnimatePresence mode="popLayout">
                {filteredRecords.length === 0 ? (
                  <motion.tr 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <td colSpan={7} className="py-6 text-center text-slate-400">
                      No matching compliance logs found in the database.
                    </td>
                  </motion.tr>
                ) : (
                  filteredRecords.map((r) => (
                    <motion.tr 
                      key={r.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-slate-700 dark:text-slate-300"
                    >
                      <td className="py-3.5 font-bold font-mono">{r.id}</td>
                      <td className="py-3.5">{r.source}</td>
                      <td className="py-3.5">{r.type}</td>
                      <td className="py-3.5 truncate max-w-[150px] font-semibold">{r.target}</td>
                      <td className="py-3.5">
                        <span className={`font-bold ${
                          r.threatScore >= 90
                            ? 'text-rose-500'
                            : r.threatScore >= 70
                            ? 'text-amber-500'
                            : 'text-slate-500'
                        }`}>
                          {r.threatScore}%
                        </span>
                      </td>
                      <td className="py-3.5">
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          r.status === 'Blacklisted'
                            ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                            : r.status === 'False Positive'
                            ? 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                            : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right space-x-1.5">
                        {r.status === 'Pending Review' ? (
                          <>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleStatusChange(r.id, 'Blacklisted')}
                              className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[10px] font-bold transition-colors cursor-pointer"
                            >
                              Blacklist
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleStatusChange(r.id, 'False Positive')}
                              className="px-2 py-1 border border-slate-200 dark:border-slate-800 text-[10px] font-bold rounded text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                            >
                              Allow
                            </motion.button>
                          </>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wide">Logged</span>
                        )}
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

    </motion.div>
  );
}
