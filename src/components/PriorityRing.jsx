import { useEffect, useState } from 'react';
import { motion, animate } from 'framer-motion';

const PRIORITY_COLORS = {
  high: { stroke: '#ef4444', glow: '#ef444440' },
  medium: { stroke: '#f97316', glow: '#f9731640' },
  low: { stroke: '#22c55e', glow: '#22c55e40' },
};

function getColorKey(score) {
  if (score >= 75) return 'high';
  if (score >= 45) return 'medium';
  return 'low';
}

export default function PriorityRing({ score }) {
  const [displayedScore, setDisplayedScore] = useState(0);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const colorKey = getColorKey(score);
  const { stroke, glow } = PRIORITY_COLORS[colorKey];

  useEffect(() => {
    const controls = animate(0, score, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate(value) {
        setDisplayedScore(Math.round(value));
      }
    });
    return () => controls.stop();
  }, [score]);

  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-[130px] h-[130px]">
        <svg width="130" height="130" viewBox="0 0 130 130" className="-rotate-90">
          {/* Background track */}
          <circle cx="65" cy="65" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
          {/* Progress arc */}
          <motion.circle
            cx="65" cy="65" r={radius}
            fill="none"
            stroke={stroke}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 8px ${glow})` }}
          />
        </svg>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black" style={{ color: stroke }}>{displayedScore}</span>
          <span className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">/ 100</span>
        </div>
      </div>
      <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Priority Score</span>
    </div>
  );
}
