import { Zap } from 'lucide-react';

const SEVERITY_COLORS = {
  Low: '#22c55e',
  Medium: '#f59e0b',
  High: '#f97316',
  Critical: '#ef4444',
};

export default function SeverityMeter({ severity, animated = true }) {
  const levels = ['Low', 'Medium', 'High', 'Critical'];
  const idx = levels.indexOf(severity);
  const pct = idx === -1 ? 0 : ((idx + 1) / 4) * 100;
  const color = SEVERITY_COLORS[severity] || '#6366f1';

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Severity Level</span>
        <span className="text-xs font-bold px-2 py-0.5 rounded-full border" style={{ color, backgroundColor: `${color}20`, borderColor: `${color}40` }}>
          <Zap size={10} className="inline mr-1" />{severity}
        </span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: animated ? `${pct}%` : '0%',
            background: `linear-gradient(90deg, #22c55e, ${color})`,
            transition: animated ? 'width 1.2s cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
            boxShadow: `0 0 10px ${color}60`,
          }}
        />
      </div>
      <div className="flex justify-between mt-1.5">
        {levels.map((lvl, i) => (
          <span key={lvl} className="text-[10px]" style={{ color: i <= idx ? color : '#334155' }}>
            {lvl}
          </span>
        ))}
      </div>
    </div>
  );
}
