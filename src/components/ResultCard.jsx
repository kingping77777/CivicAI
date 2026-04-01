import { motion, AnimatePresence } from 'framer-motion';
import { Tag, Building2, Lightbulb, ChevronDown, ChevronUp, Target, Clock, Users } from 'lucide-react';
import { useState } from 'react';
import SeverityMeter from './SeverityMeter';
import PriorityRing from './PriorityRing';
import EmailPreview from './EmailPreview';
import { useLanguage } from '../context/LanguageContext';

const CATEGORY_ICONS = { // Moved outside component
  'Roads & Infrastructure': '🛣️',
  'Waste Management': '🗑️',
  'Water & Sanitation': '💧',
  'Electricity': '⚡',
  'Public Safety': '🚨',
  'Noise Pollution': '🔊',
  'Parks & Recreation': '🌳',
  'Animal Control': '🐾',
  'Other': '📋',
};

const SEVERITY_BADGE = { // Moved outside component
  Low: { bg: 'rgba(34,197,94,0.15)', border: 'rgba(34,197,94,0.35)', text: '#86efac' },
  Medium: { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.35)', text: '#fde68a' },
  High: { bg: 'rgba(249,115,22,0.15)', border: 'rgba(249,115,22,0.35)', text: '#fdba74' },
  Critical: { bg: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.35)', text: '#fca5a5' },
};

const containerVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1, delayChildren: 0.1 }
  },
  exit: { opacity: 0, y: -16, transition: { duration: 0.3 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

export default function ResultCard({ result, complaint, location, onToast }) {
  const { t, lang } = useLanguage();
  const [showEmail, setShowEmail] = useState(false);
  if (!result) return null;
  const icon = CATEGORY_ICONS[result.category] || '📋';
  const badge = SEVERITY_BADGE[result.severity] || SEVERITY_BADGE.Medium;
  const localizedSeverity = t(result.severity.toLowerCase()) || result.severity;

  return (
    <AnimatePresence>
      <motion.div
        key="result"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="glass-card p-6 space-y-5"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
              style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)' }}>
              {icon}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <Tag size={11} className="text-slate-500 shrink-0" />
                <span className="text-[10px] uppercase tracking-widest font-semibold text-slate-500 truncate">{t('category')}</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-slate-100 truncate">{result.category}</h2>
            </div>
          </div>
          {/* Metadata badges */}
          <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 shrink-0">
            <span className="text-xs font-bold px-3 py-1 rounded-full border"
              style={{ backgroundColor: badge.bg, borderColor: badge.border, color: badge.text }}>
              {localizedSeverity}
            </span>
            {result.language && (
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-400 uppercase tracking-tighter">
                🌐 {result.language}
              </span>
            )}
          </div>
        </motion.div>

        {/* Department */}
        <motion.div variants={itemVariants} className="flex items-center gap-2 px-3 py-2 rounded-lg"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <Building2 size={13} className="text-indigo-400 shrink-0" />
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 mr-1">{t('department')}:</span>
            <span className="text-xs text-slate-300 font-medium">{result.department}</span>
          </div>
        </motion.div>

        {/* Metrics row */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
          <SeverityMeter severity={result.severity} animated />
          <div className="flex justify-center">
            <PriorityRing score={result.priority_score} />
          </div>
        </motion.div>

        {/* AI Extra Insights */}
        {(result.confidence_score || result.estimated_resolution_time) && (
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
            {result.confidence_score && (
              <div className="flex-1 min-w-[90px] flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                <Target size={14} className="text-cyan-400 mb-1.5" />
                <span className="text-lg font-black text-slate-200 leading-none mb-1">{result.confidence_score}%</span>
                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold text-center">{t('confidence')}</span>
              </div>
            )}
            {result.estimated_resolution_time && (
              <div className="flex-1 min-w-[90px] flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                <Clock size={14} className="text-fuchsia-400 mb-1.5" />
                <span className="text-sm font-bold text-slate-200 leading-none mb-1.5 mt-0.5">{result.estimated_resolution_time}</span>
                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold text-center">{t('resolution')}</span>
              </div>
            )}
            {result.affected_population && (
              <div className="flex-1 min-w-[90px] flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                <Users size={14} className="text-emerald-400 mb-1.5" />
                <span className="text-sm font-bold text-slate-200 leading-none mb-1.5 mt-0.5">{t(result.affected_population) || result.affected_population}</span>
                <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold text-center">{t('population')}</span>
              </div>
            )}
          </motion.div>
        )}

        {/* AI Suggestion */}
        <motion.div variants={itemVariants} className="rounded-xl p-4"
          style={{ background: 'rgba(99,102,241,0.07)', border: '1px solid rgba(99,102,241,0.18)' }}>
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb size={13} style={{ color: '#818cf8' }} />
            <span className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: '#818cf8' }}>{t('suggestion')}</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{lang === 'hi' ? (result.suggestion_hi || result.suggestion) : (result.suggestion_en || result.suggestion)}</p>
        </motion.div>

        {/* Email toggle */}
        <motion.div variants={itemVariants}>
          <button
            onClick={() => setShowEmail(v => !v)}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{
              background: showEmail ? 'rgba(99,102,241,0.12)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${showEmail ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.08)'}`,
              color: showEmail ? '#a5b4fc' : '#94a3b8',
            }}
          >
            <span>✉ {t('emailTitle')}</span>
            {showEmail ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </motion.div>

        <AnimatePresence>
          {showEmail && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden' }}
            >
              <EmailPreview result={result} complaint={complaint} location={location} onToast={onToast} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
