import { Settings, Shield, Mail, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function HeroHeader() {
  const { t, toggleLang } = useLanguage();

  return (
    <header className="text-center py-10 px-4">

      {/* Language Toggle */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={toggleLang}
          className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold hover:bg-indigo-500/20 transition-colors"
          title={t('langToggleTooltip')}
        >
          {t('langToggle')}
        </button>
      </div>

      {/* Logo pill */}
      <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/[.12] border border-indigo-500/[.25] px-4 py-1.5 mb-5">
        <Sparkles size={12} className="text-indigo-400" />
        <span className="text-xs font-semibold text-indigo-300 tracking-widest uppercase">{t('heroBadge')}</span>
      </div>

      {/* Title */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-3 tracking-tight">
        <span className="gradient-text">CivicAI</span>
      </h1>
      <p className="text-lg sm:text-xl md:text-2xl font-light text-slate-400 mb-2 px-2">
        {t('heroTitle')}
      </p>
      <p className="text-sm md:text-base text-slate-500 max-w-md mx-auto leading-relaxed px-4">
        {t('heroSub')}
      </p>

      {/* Feature pills */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-6 px-2">
        <div
          className="floating-chip flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium bg-white/5 border border-white/[.09] text-slate-400"
          style={{ animationDelay: '0ms' }}
        >
          <Settings size={12} /> {t('feat1')}
        </div>
        <div
          className="floating-chip flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium bg-white/5 border border-white/[.09] text-slate-400"
          style={{ animationDelay: '200ms' }}
        >
          <Shield size={12} /> {t('feat2')}
        </div>
        <div
          className="floating-chip flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium bg-white/5 border border-white/[.09] text-slate-400"
          style={{ animationDelay: '400ms' }}
        >
          <Mail size={12} /> {t('feat3')}
        </div>
      </div>
    </header>
  );
}
