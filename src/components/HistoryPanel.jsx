import { Clock, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SEV_COLOR = {
  Low: '#22c55e', Medium: '#f59e0b', High: '#f97316', Critical: '#ef4444',
};

export default function HistoryPanel({ history, onClear }) {
  const { t } = useLanguage();

  if (history.length === 0) return null;

  return (
    <div className="glass-card p-5 mt-4">
      <div className="flex items-center gap-2 mb-3">
        <Clock size={14} className="text-slate-400" />
        <span className="text-sm font-semibold text-slate-300">{t('recentTitle')}</span>
        <button
          onClick={onClear}
          className="ml-auto flex items-center gap-1 text-xs text-slate-600 hover:text-red-400 transition-colors"
        >
          <Trash2 size={12} /> {t('clearBtn')}
        </button>
      </div>
      <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
        {history.map(h => (
          <div key={h.id} className="flex items-start gap-3 px-3 py-2 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
              style={{ backgroundColor: SEV_COLOR[h.severity] || '#6366f1' }} />
            <div className="min-w-0">
              <p className="text-xs text-slate-300 truncate">{h.complaint}{h.complaint.length >= 120 ? '…' : ''}</p>
              <div className="flex gap-2 mt-0.5">
                <span className="text-[10px] text-slate-500">{h.category}</span>
                <span className="text-[10px]" style={{ color: SEV_COLOR[h.severity] }}>{h.severity}</span>
                <span className="text-[10px] text-slate-600">P:{h.priority_score}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
