import { useState, useEffect } from 'react';
import { Sparkles, MapPin, ChevronRight, Loader2, Mic, MicOff } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const DEMOS = [
  {
    label: '🕳️ Pothole',
    complaint: 'There is a massive pothole on MG Road near Gandhi Circle. Three bikes have already fallen and people are getting injured daily. This is extremely dangerous and needs urgent repair.',
    location: 'MG Road, Gandhi Circle',
  },
  {
    label: '💧 Water Leak',
    complaint: 'A water pipeline has been leaking continuously for the past 5 days on Nehru Street next to the government school. The road is flooded and children are falling. Please fix it immediately.',
    location: 'Nehru Street, Sector 12',
  },
  {
    label: '🇮🇳 Hindi Demo',
    complaint: 'नमस्ते, हमारे इलाके में पिछले २ दिनों से बिजली नहीं है। स्ट्रीट लाइट भी काम नहीं कर रही हैं और रात में बहुत अंधेरा रहता है। कृपया इसे जल्दी ठीक करें।',
    location: 'शांति नगर, मेन रोड',
  },
];

export default function ComplaintForm({ onSubmit, loading }) {
  const { t, lang } = useLanguage();
  const [complaint, setComplaint] = useState('');
  const [location, setLocation] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;

        rec.onresult = (event) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          if (currentTranscript) {
            setComplaint(prev => {
              // Only append if it's the final result of that snippet to avoid duplicates,
              // or just replace for simplicity if it's not continuous.
              // For a simple hackathon version:
              return prev.trim() + ' ' + currentTranscript;
            });
          }
        };

        rec.onerror = () => setIsListening(false);
        rec.onend = () => setIsListening(false);
        setRecognition(rec);
      }
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
      setIsListening(false);
    } else {
      if (recognition) {
        // Set language based on UI toggle (hi-IN for Hindi, en-IN for English)
        recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
        recognition.start();
        setIsListening(true);
      } else {
        alert("Speech Recognition not supported in this browser.");
      }
    }
  };

  function loadDemo(demo) {
    setComplaint(demo.complaint);
    setLocation(demo.location);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (complaint.trim().length < 15) return;
    onSubmit(complaint.trim(), location.trim());
  }

  const charCount = complaint.length;
  const isReady = charCount >= 15;

  return (
    <form onSubmit={handleSubmit} className="glass-card gradient-border p-6">
      {/* Demo chips */}
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">{t('tryDemo')}</p>
        <div className="flex gap-2 flex-wrap">
          {DEMOS.map(d => (
            <button type="button" key={d.label}
              onClick={() => loadDemo(d)}
              className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 hover:bg-indigo-500/20"
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Complaint textarea */}
      <div className="mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <label className="block text-sm font-semibold text-slate-300">
            {t('describeLabel')} <span className="text-red-400">*</span>
          </label>
          {recognition && (
            <button
              type="button"
              onClick={toggleListening}
              className={`flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border transition-all ${isListening
                  ? 'bg-red-500/20 border-red-500/50 text-red-400 animate-pulse'
                  : 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20'
                }`}
            >
              {isListening ? <MicOff size={12} /> : <Mic size={12} />}
              {isListening ? 'Listening...' : t('voiceBtn')}
            </button>
          )}
        </div>
        <div className="relative">
          <textarea
            className="civic-input px-4 py-3 min-h-[130px] border-2 focus:border-indigo-500 transition-colors"
            placeholder={t('placeholder')}
            value={complaint}
            onChange={e => setComplaint(e.target.value)}
            maxLength={1200}
            required
            style={isListening ? { borderColor: 'rgba(239, 68, 68, 0.4)' } : {}}
          />
          <div className="absolute bottom-3 right-3 text-xs text-slate-500 bg-slate-900/80 px-1.5 rounded">
            <span className={charCount > 1000 ? 'text-orange-400' : ''}>{charCount}</span>/1200
          </div>
        </div>
      </div>

      {/* Location input */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-slate-300 mb-2">
          <MapPin size={13} className="inline mr-1 text-slate-400" />
          {t('locationLabel')} <span className="text-slate-600 font-normal">{t('optional')}</span>
        </label>
        <input
          type="text"
          className="civic-input px-4 py-2.5"
          placeholder={t('locationPlaceholder')}
          value={location}
          onChange={e => setLocation(e.target.value)}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading || !isReady}
        className="btn-primary pulse-glow w-full py-3.5 text-sm flex items-center justify-center gap-2"
      >
        <span className="flex items-center gap-2">
          {loading
            ? <><Loader2 size={16} className="animate-spin" /> {t('analyzing')}</>
            : <><Sparkles size={16} /> {t('analyzeBtn')} <ChevronRight size={15} /></>
          }
        </span>
      </button>
    </form>
  );
}
