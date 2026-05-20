'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  AlertTriangle, 
  ArrowLeft, 
  ArrowRight, 
  Banknote, 
  CheckCircle2, 
  FileCheck, 
  PhoneCall, 
  ShieldAlert, 
  UploadCloud,
  Loader2
} from 'lucide-react';
import { useToast } from '@/components/toast-provider';

interface IncidentReport {
  id: string;
  channel: string;
  details: string;
  desc: string;
  timestamp: string;
  status: 'Pending Verification' | 'Report Dispatched' | 'Resolved';
}

const stepVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', damping: 24, stiffness: 140 }
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 120 : -120,
    opacity: 0,
    transition: { duration: 0.18 }
  })
};

function ReportsContent() {
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward

  // Form fields
  const [channel, setChannel] = useState('SMS');
  const [details, setDetails] = useState('');
  const [desc, setDesc] = useState('');
  
  // File upload state
  const [fileName, setFileName] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);

  // Active reports logs
  const [activeReports, setActiveReports] = useState<IncidentReport[]>([
    { id: 'INC-8891', channel: 'SMS Phishing', details: 'http://icici-verify-sec.bit.ly', desc: 'Blocked spam sms with links', timestamp: '2026-05-20 09:12', status: 'Report Dispatched' },
    { id: 'INC-7210', channel: 'WhatsApp Call', details: '+91 99887 76655', desc: 'Pretending to offer high daily return clip likes job.', timestamp: '2026-05-19 14:02', status: 'Pending Verification' }
  ]);

  // Sync with scanner redirection query params
  useEffect(() => {
    const qChannel = searchParams.get('channel');
    const qDetails = searchParams.get('details');
    const qDesc = searchParams.get('desc');

    if (qChannel) setChannel(qChannel);
    if (qDetails) setDetails(qDetails);
    if (qDesc) setDesc(qDesc);
  }, [searchParams]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFileName(e.dataTransfer.files[0].name);
      showToast(`Screenshot "${e.dataTransfer.files[0].name}" attached!`, 'success');
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
      showToast(`Screenshot "${e.target.files[0].name}" attached!`, 'success');
    }
  };

  const handleNextStep = () => {
    if (step === 1 && !details.trim()) {
      showToast('Please enter the fraud details/identifier.', 'warning');
      return;
    }
    setDirection(1);
    setStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    setDirection(-1);
    setStep((prev) => prev - 1);
  };

  const handleSubmitReport = () => {
    const newReport: IncidentReport = {
      id: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
      channel,
      details,
      desc,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Pending Verification'
    };

    setActiveReports((prev) => [newReport, ...prev]);
    showToast('Report submitted and dispatched to regional Cyber Safety Cell.', 'success');
    setDirection(1);
    setStep(4);
  };

  const handleResetForm = () => {
    setDetails('');
    setDesc('');
    setFileName('');
    setDirection(-1);
    setStep(1);
  };

  const emergencyContacts = [
    { name: 'SBI Helpline', phone: '1800-11-2211', type: 'State Bank of India' },
    { name: 'HDFC Cyber Cell', phone: '1800-20-94324', type: 'HDFC Bank' },
    { name: 'National Portal', phone: '1930', type: 'Government Cyber Crime' }
  ];

  return (
    <div className="space-y-12">
      
      {/* HEADER SECTION */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-heading text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-amber-500 animate-pulse" />
          Scam Reporting Center
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          File official incident warnings, notify cyber cells, and freeze bank accounts using instant hotlines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* PROGRESSIVE FORM WIZARD */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 p-6 md:p-8 rounded-2xl shadow-sm space-y-6 overflow-hidden min-h-[460px] flex flex-col justify-between">
          
          {/* STEP INDICATORS */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
              Step {step === 4 ? 3 : step} of 3
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((s) => (
                <span
                  key={s}
                  className={`w-5 h-1.5 rounded-full transition-all duration-200 ${
                    step >= s ? 'bg-blue-600 w-8' : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* SLIDING WIZARD ANIMATIONS */}
          <div className="flex-1 relative my-4 min-h-[280px]">
            <AnimatePresence custom={direction} mode="wait">
              
              {/* STEP 1: CHANNELS & DETAILS */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-4 absolute inset-x-0"
                >
                  <h3 className="text-sm font-bold font-heading text-slate-900 dark:text-slate-100">
                    What type of fraud was encountered?
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wide">Scam Channel</label>
                      <select
                        value={channel}
                        onChange={(e) => setChannel(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3 py-2.5 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-200 focus:outline-none"
                      >
                        <option value="SMS">SMS Phishing</option>
                        <option value="WhatsApp">WhatsApp Message</option>
                        <option value="UPI Request">Fake UPI Request</option>
                        <option value="Phone Call">Vishing (Voice Call)</option>
                        <option value="Website">Spoofed Website</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wide">
                        {channel === 'Website' ? 'Website URL' : 'Caller / UPI ID / Sender'}
                      </label>
                      <input
                        type="text"
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder={channel === 'Website' ? 'http://hdfc-verify.bit.ly' : '+91 98765-43210'}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-200 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1 pt-2">
                    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wide">Description of the Incident</label>
                    <textarea
                      value={desc}
                      onChange={(e) => setDesc(e.target.value)}
                      placeholder="Explain how the scammer approached you or what demands they made..."
                      className="w-full h-24 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/20 text-slate-800 dark:text-slate-200 focus:outline-none leading-relaxed"
                    />
                  </div>
                </motion.div>
              )}

              {/* STEP 2: SCREENSHOT ATTACHMENT */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-4 absolute inset-x-0"
                >
                  <h3 className="text-sm font-bold font-heading text-slate-900 dark:text-slate-100">
                    Upload Screenshot Proof (Optional)
                  </h3>
                  
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all flex flex-col items-center justify-center min-h-[160px] relative cursor-pointer
                      ${isDragOver 
                        ? 'border-blue-500 bg-blue-500/5 glow-border-blue' 
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    
                    {fileName ? (
                      <motion.div 
                        initial={{ scale: 0.8 }} 
                        animate={{ scale: 1 }} 
                        className="space-y-2 text-blue-600 dark:text-blue-400"
                      >
                        <FileCheck className="w-10 h-10 mx-auto text-emerald-500" />
                        <span className="text-xs font-bold font-heading">{fileName}</span>
                        <p className="text-[10px] text-slate-400">Drag/click again to replace screenshot</p>
                      </motion.div>
                    ) : (
                      <div className="space-y-2 text-slate-500 dark:text-slate-400">
                        <UploadCloud className="w-10 h-10 mx-auto text-slate-400" />
                        <span className="text-xs font-semibold block">Drag & drop your screenshot here</span>
                        <p className="text-[10px] text-slate-400">Supports JPEG, PNG up to 5MB</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: PREVIEW */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  custom={direction}
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-4 absolute inset-x-0"
                >
                  <h3 className="text-sm font-bold font-heading text-slate-900 dark:text-slate-100">
                    Verify compliance details before dispatching
                  </h3>
                  
                  <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-900 space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <div>
                      <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wide block">Channel:</span>
                      <span className="font-semibold">{channel}</span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wide block">Target Info:</span>
                      <span className="font-semibold font-mono">{details}</span>
                    </div>
                    {desc && (
                      <div>
                        <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wide block">Description:</span>
                        <p className="leading-relaxed">{desc}</p>
                      </div>
                    )}
                    {fileName && (
                      <div>
                        <span className="font-bold text-slate-400 uppercase text-[9px] tracking-wide block">Screenshot Attachment:</span>
                        <span className="font-semibold text-emerald-500 dark:text-emerald-400">{fileName}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 4: SUCCESS */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="text-center py-6 space-y-4 max-w-sm mx-auto absolute inset-x-0"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                    className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20 shadow-xl"
                  >
                    <CheckCircle2 className="w-9 h-9" />
                  </motion.div>
                  
                  <div className="space-y-1">
                    <h4 className="text-base font-bold font-heading text-slate-900 dark:text-slate-200">
                      Report Dispatched
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Incident records have been encrypted and uploaded to the registry. Cyber cells and banks have been notified.
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleResetForm}
                    className="px-5 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                  >
                    Submit Another Report
                  </motion.button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* BACK / NEXT TRIGGER ACTIONS */}
          {step < 4 && (
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 relative z-20">
              <button
                onClick={handlePrevStep}
                disabled={step === 1}
                className="inline-flex items-center gap-1 px-4 py-2 border border-slate-200 dark:border-slate-800 text-xs font-bold uppercase tracking-wider rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              {step === 3 ? (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSubmitReport}
                  className="inline-flex items-center gap-1 px-5 py-2.5 btn-gradient-blue text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>Transmit Report</span>
                </motion.button>
              ) : (
                <button
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-1 px-5 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}

        </div>

        {/* BANK EMERGENCY CONTACT CODES */}
        <div className="space-y-6">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card glow-border-blue p-6 rounded-2xl shadow-sm space-y-4"
          >
            <div className="flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-blue-600 shrink-0" />
              <h3 className="text-xs font-bold font-heading uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Direct Freeze Hotlines
              </h3>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              If you entered passwords or completed fraudulent UPI requests, call your bank immediately to freeze your account:
            </p>

            <div className="space-y-2">
              {emergencyContacts.map((contact) => (
                <motion.div 
                  key={contact.name}
                  whileHover={{ x: 3 }}
                  className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-900 rounded-xl flex items-center justify-between text-xs font-sans"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{contact.name}</span>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500">{contact.type}</p>
                  </div>
                  <a
                    href={`tel:${contact.phone}`}
                    className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>{contact.phone}</span>
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>

      {/* FLAGGED LOGS SUBMITTED */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 rounded-2xl shadow-sm space-y-4"
      >
        <h3 className="text-sm font-bold font-heading text-slate-800 dark:text-slate-200">
          Your Reported Fraud Logs
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-900 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                <th className="pb-3 font-semibold">Incident ID</th>
                <th className="pb-3 font-semibold">Category</th>
                <th className="pb-3 font-semibold">Flagged Details</th>
                <th className="pb-3 font-semibold">Logged Timestamp</th>
                <th className="pb-3 font-semibold text-right">Filing Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {activeReports.map((report) => (
                <tr key={report.id} className="text-slate-700 dark:text-slate-300">
                  <td className="py-3 font-bold font-mono">{report.id}</td>
                  <td className="py-3">{report.channel}</td>
                  <td className="py-3 font-mono font-semibold max-w-[200px] truncate">{report.details}</td>
                  <td className="py-3">{report.timestamp}</td>
                  <td className="py-3 text-right">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      report.status === 'Report Dispatched'
                        ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                    }`}>
                      {report.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

    </div>
  );
}

export default function ReportsPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    }>
      <ReportsContent />
    </Suspense>
  );
}
