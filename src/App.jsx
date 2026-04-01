import { useState, useCallback } from 'react';
import HeroHeader from './components/HeroHeader';
import ComplaintForm from './components/ComplaintForm';
import ResultCard from './components/ResultCard';
import MiniDashboard from './components/MiniDashboard';
import HistoryPanel from './components/HistoryPanel';
import Toast from './components/Toast';
import { analyzeComplaint } from './services/geminiService';
import { useComplaintHistory } from './hooks/useComplaintHistory';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { t, lang } = useLanguage();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentComplaint, setCurrentComplaint] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [toast, setToast] = useState(null);
  const { history, addToHistory, clearHistory } = useComplaintHistory();

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  async function handleSubmit(complaint, location) {
    setLoading(true);
    setResult(null);
    setCurrentComplaint(complaint);
    setCurrentLocation(location);
    try {
      const data = await analyzeComplaint(complaint, location, lang);
      setResult(data);
      addToHistory(complaint, location, data);
    } catch (err) {
      showToast(t('analysisErrorToast') || 'Analysis failed — please try again.', 'error');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      {/* Floating nav bar */}
      <nav className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 py-3 border-b"
        style={{
          background: 'rgba(8,12,24,0.85)',
          backdropFilter: 'blur(20px)',
          borderColor: 'rgba(255,255,255,0.06)',
        }}>
        <div className="flex items-center gap-2">
          <span className="text-lg font-black gradient-text">CivicAI</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
            style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.25)' }}>
            BETA
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-600 hidden sm:block">Powered by Gemini 1.5 Flash</span>
          <div className="w-2 h-2 rounded-full bg-green-400 pulse-dot" title="AI Online" />
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <HeroHeader />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-6">
          {/* Left column — Input */}
          <div className="lg:col-span-5 space-y-5">
            <ComplaintForm onSubmit={handleSubmit} loading={loading} />
            {history.length > 0 && (
              <>
                <MiniDashboard history={history} />
                <HistoryPanel history={history} onClear={clearHistory} />
              </>
            )}
          </div>

          {/* Right column — Output */}
          <div className="lg:col-span-7">
            {!result && !loading && (
              <div className="glass-card p-10 flex flex-col items-center justify-center text-center min-h-[280px]"
                style={{ border: '1px dashed rgba(255,255,255,0.08)' }}>
                <div className="text-4xl mb-4">🏛️</div>
                <p className="text-slate-500 text-sm font-medium">{t('emptyAnalysisTitle') || 'Your AI analysis will appear here'}</p>
                <p className="text-slate-600 text-xs mt-1">{t('emptyAnalysisSub') || 'Describe your complaint and click Analyze'}</p>
              </div>
            )}

            {loading && (
              <div className="glass-card p-8 flex flex-col items-center justify-center min-h-[280px] space-y-5">
                <div className="flex gap-2">
                  {[0, 1, 2].map(i => (
                    <div key={i} className="w-3 h-3 rounded-full bg-indigo-500"
                      style={{ animation: `bounce 1s ease-in-out ${i * 0.15}s infinite` }} />
                  ))}
                </div>
                <div className="text-center">
                  <p className="text-slate-300 font-semibold text-sm">{t('analyzingTitle') || 'Analyzing with Gemini AI...'}</p>
                  <p className="text-slate-600 text-xs mt-1">{t('analyzingSub') || 'Classifying · Scoring · Drafting email'}</p>
                </div>
                {[t('analyzingStep1') || 'Analyzing complaint...', t('analyzingStep2') || 'Scoring severity...', t('analyzingStep3') || 'Generating email...'].map((s, i) => (
                  <div key={s || i} className="w-full">
                    <div className="flex justify-between text-[10px] text-slate-500 mb-1 px-1">
                      <span>{s}</span>
                    </div>
                    <div className="shimmer h-3 rounded" style={{ width: `${70 + i * 10}%`, animationDelay: `${i * 0.2}s` }} />
                  </div>
                ))}
                <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }`}</style>
              </div>
            )}

            {result && (
              <ResultCard
                result={result}
                complaint={currentComplaint}
                location={currentLocation}
                onToast={showToast}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <p className="text-xs text-slate-600">
          CivicAI · Smart Complaint Intelligence · Built for civic impact
        </p>
      </footer>

      {/* Toast */}
      {toast && (
        <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
