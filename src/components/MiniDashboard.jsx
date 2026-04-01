import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BarChart2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#22c55e', '#f97316', '#ec4899'];

function buildChartData(history) {
  const counts = {};
  for (const h of history) {
    counts[h.category] = (counts[h.category] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([name, count]) => ({ name: name.split(' ')[0], count, full: name }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 7);
}

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="px-3 py-2 rounded-lg text-xs"
        style={{ background: 'rgba(15,20,40,0.95)', border: '1px solid rgba(255,255,255,0.1)', color: '#e2e8f0' }}>
        <div className="font-semibold">{payload[0].payload.full}</div>
        <div className="text-slate-400">{payload[0].value} complaint{payload[0].value !== 1 ? 's' : ''}</div>
      </div>
    );
  }
  return null;
};

export default function MiniDashboard({ history }) {
  const { t } = useLanguage();
  const data = buildChartData(history);
  if (data.length === 0) return null;

  return (
    <div className="glass-card p-5 mt-4">
      <div className="flex items-center gap-2 mb-4">
        <BarChart2 size={15} style={{ color: '#6366f1' }} />
        <span className="text-sm font-semibold text-slate-300">{t('historyTitle')}</span>
        <span className="ml-auto text-xs text-slate-500">{history.length} {t('historyTotal')}</span>
      </div>
      <ResponsiveContainer width="100%" height={110}>
        <BarChart data={data} barSize={22}>
          <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
