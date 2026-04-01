import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  const isSuccess = type === 'success';
  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border"
      style={{
        background: isSuccess ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
        borderColor: isSuccess ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)',
        backdropFilter: 'blur(20px)',
        animation: 'fadeInUp 0.3s ease',
        minWidth: 240,
      }}
    >
      {isSuccess
        ? <CheckCircle size={18} className="text-green-400 shrink-0" />
        : <AlertCircle size={18} className="text-red-400 shrink-0" />
      }
      <span className="text-sm font-medium" style={{ color: isSuccess ? '#86efac' : '#fca5a5' }}>
        {message}
      </span>
      <button onClick={onClose} className="ml-auto text-slate-500 hover:text-slate-300 transition-colors">
        <X size={14} />
      </button>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
