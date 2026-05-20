'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  BookOpen, 
  Search, 
  ChevronDown, 
  ShieldAlert, 
  AlertTriangle, 
  HelpCircle,
  PlayCircle
} from 'lucide-react';
import { useToast } from '@/components/toast-provider';

interface ScamItem {
  id: number;
  category: 'UPI' | 'Job' | 'Loan' | 'SIM' | 'Investment';
  title: string;
  trap: string;
  dialogue: string;
  defense: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', damping: 22, stiffness: 150 }
  }
};

export default function EducationPage() {
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'UPI' | 'Job' | 'Loan' | 'SIM' | 'Investment'>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const categories = [
    { name: 'all', label: 'All Scams' },
    { name: 'UPI', label: 'UPI Request' },
    { name: 'Job', label: 'Fake Jobs' },
    { name: 'Loan', label: 'Urgent Loans' },
    { name: 'SIM', label: 'SIM Upgrades' },
    { name: 'Investment', label: 'Crypto Double' }
  ] as const;

  const scams: ScamItem[] = [
    {
      id: 1,
      category: 'UPI',
      title: 'Baiting UPI Request Fraud',
      trap: 'Scammers send you a request on Google Pay or PhonePe that says "SBI Online Cashback Refund" or similar. Once you click and type your PIN, money is deducted instead of credited.',
      dialogue: 'Scammer: "Open Google Pay, I have initiated a refund of Rs. 4,999. You just need to click on cashback, and enter your UPI PIN to authenticate."',
      defense: 'Remember: You NEVER need to enter your UPI PIN to receive money. PIN is only for sending money. If anyone asks for a PIN, hang up.'
    },
    {
      id: 2,
      category: 'Job',
      title: 'WhatsApp YouTube Clip Like bait',
      trap: 'You receive an invite offering Rs. 50 per video like. They pay you Rs. 150 initially to gain trust, then invite you to a "VIP Telegram group" where you must invest money to get bigger returns.',
      dialogue: 'Scammer: "Our firm pays daily cashback. Just like 3 YouTube links. After that, join VIP crypto trading to double your daily deposit."',
      defense: 'Never participate in "prepaid tasks" or investment tasks where you must pay money first. Standard firms never request pre-funding.'
    },
    {
      id: 3,
      category: 'Loan',
      title: 'Instant Credit App Blackmail',
      trap: 'Advertisements offer paperless loans in 2 minutes. Once installed, the app requests access to your entire contact list and gallery. If you delay payment by a single day, they threaten to share morphed images with your contacts.',
      dialogue: 'Threat Message: "Your loan is unpaid. If not paid by 2 PM, we will dispatch your ID proof and bad contact labels to everyone in your directory list."',
      defense: 'Only download loan apps certified by RBI. Never grant contact list or storage permissions to short-term loan apps.'
    },
    {
      id: 4,
      category: 'SIM',
      title: 'SIM Swap Executive Scare',
      trap: 'A fake customer agent calls claiming your 4G SIM will shut down unless you register for 5G. They request you to forward an SMS with code "121" to swap the SIM card number to theirs.',
      dialogue: 'Caller: "Your SIM is about to expire. Forward the OTP message immediately to 121 to swap your carrier and avoid disconnection."',
      defense: 'Mobile service providers never ask you to forward swap SMS codes. If your network signal goes off suddenly, contact your operator.'
    },
    {
      id: 5,
      category: 'Investment',
      title: 'Fake Stock Trading Advisory',
      trap: 'You are added to a WhatsApp stock advisory group claiming high returns. They make you download a custom trading app where your account balance seems to multiply, but when you try to withdraw, they demand a 20% commission fee first.',
      dialogue: 'Admin: "Your VIP stock trade earned 200,000 INR. To withdraw this balance, pay 40,000 INR security deposit to our wallet address."',
      defense: 'All SEBI registered investment brokers must operate on authorized stock exchanges. Never trade assets on unrecognized applications.'
    }
  ];

  const handleToggleAccordion = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const filteredScams = scams.filter((scam) => {
    const matchesCategory = activeCategory === 'all' || scam.category === activeCategory;
    const matchesSearch = 
      scam.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scam.trap.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scam.defense.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-slide-in">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight font-heading text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-600" />
            Scam Threat Library
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Learn common scam scripts, warning signs, and defense strategies to keep your funds safe.
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="relative w-full sm:w-80 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search scam patterns..."
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-xs pl-10 pr-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans"
          />
        </div>
      </div>

      {/* FILTER CHIPS ROW */}
      <div className="flex flex-wrap gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => {
              setActiveCategory(cat.name);
              setExpandedId(null);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide border transition-all cursor-pointer ${
              activeCategory === cat.name
                ? 'btn-gradient-blue border-transparent shadow-md shadow-blue-500/10'
                : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* ACCORDION PATTERN LIST */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {filteredScams.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-12 rounded-2xl text-center text-slate-400">
            No matching scam template found. Try search query again.
          </div>
        ) : (
          filteredScams.map((scam) => {
            const isExpanded = expandedId === scam.id;
            
            return (
              <motion.div
                key={scam.id}
                variants={itemVariants}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* ACCORDION HEADER */}
                <button
                  onClick={() => handleToggleAccordion(scam.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading text-slate-900 dark:text-slate-100 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 text-[9px] font-extrabold uppercase rounded-lg border tracking-wider
                      ${scam.category === 'UPI' 
                        ? 'bg-blue-500/10 text-blue-600 border-blue-500/20 glow-border-blue' 
                        : scam.category === 'Job'
                        ? 'bg-purple-500/10 text-purple-600 border-purple-500/20 glow-border-purple'
                        : 'bg-teal-500/10 text-teal-600 border-teal-500/20 glow-border-teal'
                      }`}
                    >
                      {scam.category}
                    </span>
                    <span className="text-xs font-bold">{scam.title}</span>
                  </div>
                  
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-slate-400"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                {/* ACCORDION CONTENT */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-slate-100 dark:border-slate-800/80 space-y-4 text-xs leading-relaxed font-sans">
                        
                        {/* Trap explain */}
                        <div className="space-y-1">
                          <h4 className="font-bold text-slate-800 dark:text-slate-200 uppercase text-[9px] tracking-wide flex items-center gap-1.5">
                            <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                            How the Trap Works:
                          </h4>
                          <p className="text-slate-500 dark:text-slate-400">{scam.trap}</p>
                        </div>

                        {/* Script Dialogue Dialog bubble */}
                        <div className="bg-slate-50 dark:bg-slate-950/80 border border-slate-200/50 dark:border-slate-900 p-4 rounded-xl space-y-1.5">
                          <h4 className="font-bold text-slate-800 dark:text-slate-200 uppercase text-[9px] tracking-wide flex items-center gap-1.5">
                            <PlayCircle className="w-3.5 h-3.5 text-blue-500" />
                            Typical Scammer Dialogue Script:
                          </h4>
                          <p className="text-slate-600 dark:text-slate-400 font-mono text-[11px] leading-relaxed italic">
                            {scam.dialogue}
                          </p>
                        </div>

                        {/* Defensive shield logic */}
                        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/15 text-emerald-600 dark:text-emerald-400 rounded-xl space-y-1 flex gap-2.5 items-start">
                          <AlertTriangle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <div className="space-y-0.5">
                            <h4 className="font-bold uppercase text-[9px] tracking-wide">Shield Defensive Command:</h4>
                            <p className="text-slate-600 dark:text-emerald-300">{scam.defense}</p>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        )}
      </motion.div>

    </div>
  );
}
