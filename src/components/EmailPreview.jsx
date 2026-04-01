import { useState } from 'react';
import { Copy, Mail, Download, Check, ExternalLink, FileText } from 'lucide-react';
import { exportComplaintPDF } from '../utils/pdfExport';
import { useLanguage } from '../context/LanguageContext';

export default function EmailPreview({ result, complaint, location, onToast }) {
  const { t, lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const activeSubject = lang === 'hi' ? (result.email_subject_hi || result.email_subject) : (result.email_subject_en || result.email_subject);
    const activeBody = lang === 'hi' ? (result.email_body_hi || result.email_body) : (result.email_body_en || result.email_body);
    const text = `Subject: ${activeSubject}\n\n${activeBody}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onToast(t('copiedToast'), 'success');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onToast(t('copyErrorToast'), 'error');
    }
  }

  function handleMailto() {
    const activeSubject = lang === 'hi' ? (result.email_subject_hi || result.email_subject) : (result.email_subject_en || result.email_subject);
    const activeBody = lang === 'hi' ? (result.email_body_hi || result.email_body) : (result.email_body_en || result.email_body);
    const subject = encodeURIComponent(activeSubject);
    const body = encodeURIComponent(activeBody);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
  }

  function handlePDF() {
    exportComplaintPDF(result, complaint, location);
    onToast(t('pdfToast'), 'success');
  }

  return (
    <div className="glass-card p-5 mt-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}>
            <Mail size={14} style={{ color: '#6366f1' }} />
          </div>
          <span className="text-sm font-semibold text-slate-200">{t('emailPreviewTitle')}</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
          {t('readyToSend')}
        </span>
      </div>

      {/* Subject line */}
      <div className="mb-3 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06]">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mr-2">{t('toLabel')}:</span>
        <span className="text-xs text-slate-400">{result.department}</span>
        <div className="mt-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mr-2">{t('subjectLabel')}:</span>
          <span className="text-xs text-slate-300 font-medium">{lang === 'hi' ? (result.email_subject_hi || result.email_subject) : (result.email_subject_en || result.email_subject)}</span>
        </div>
      </div>

      {/* Body */}
      <div className="email-body text-slate-300 bg-white/[0.02] rounded-lg p-3 border border-white/[0.04] max-h-52 overflow-y-auto">
        {lang === 'hi' ? (result.email_body_hi || result.email_body) : (result.email_body_en || result.email_body)}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2 mt-4 text-xs font-semibold">
        <button onClick={handleCopy}
          className="flex-1 min-w-[120px] bg-slate-700/50 hover:bg-slate-700 text-slate-200 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors border border-slate-600">
          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
          {copied ? t('copied') : t('copyBtn')}
        </button>
        <button onClick={handlePDF}
          className="flex-1 min-w-[120px] bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-500/20">
          <Download size={14} /> {t('pdfBtn')}
        </button>
        <button onClick={handleMailto}
          className="flex-1 min-w-[120px] bg-slate-100 hover:bg-white text-slate-900 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <Mail size={14} /> {t('mailBtn')} <ExternalLink size={12} className="opacity-50" />
        </button>
      </div>
    </div>
  );
}
