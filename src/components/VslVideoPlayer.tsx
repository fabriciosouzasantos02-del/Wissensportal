import React, { useState } from 'react';
import { Activity, Mail, Play, ShieldCheck, Volume2 } from 'lucide-react';
import { TARGET_EMAIL, DISPLAY_EMAIL } from '../types';
import { SupportedLanguage, translations } from '../translations';

interface VslVideoPlayerProps {
  currentLang?: SupportedLanguage;
  instructionText?: string;
  onCtaClick?: () => void;
}

/**
 * The VSL is hosted on YouTube so video bandwidth never counts against the
 * Vercel free plan. The iframe only loads after the visitor taps play
 * (facade pattern), so the page itself stays light.
 */
const YOUTUBE_VIDEO_ID = 'S1bEpU-ZYxw';
const YOUTUBE_EMBED_URL =
  `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}` +
  '?autoplay=1&rel=0&modestbranding=1&playsinline=1';

export const VslVideoPlayer: React.FC<VslVideoPlayerProps> = ({ currentLang = 'de' }) => {
  const t = translations[currentLang] || translations.de;
  const [hasStarted, setHasStarted] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto my-4 sm:my-6 relative">
      <div className="flex items-center justify-between px-2 pb-2 text-xs text-[#a8a090]">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[#dfb76c] font-semibold">{t.dossierBadge}</span>
        </div>
        <button
          onClick={() => setShowContactModal(true)}
          className="inline-flex items-center gap-1 hover:text-[#fce0ad] transition-colors py-0.5 px-2 rounded bg-[#131d15] border border-[#c5a059]/30 text-[11px] cursor-pointer"
        >
          <Mail className="w-3 h-3 text-[#dfb76c]" />
          <span>{t.vslModalTitle}</span>
        </button>
      </div>

      <div
        onContextMenu={(event) => event.preventDefault()}
        className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#070b08] border-2 border-[#c5a059]/40 shadow-[0_0_50px_rgba(0,0,0,0.9)] select-none"
      >
        {hasStarted ? (
          <iframe
            src={YOUTUBE_EMBED_URL}
            title={t.dossierBadge}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('/assets/vsl-archive-poster.webp')" }}
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4 text-center bg-black/45 backdrop-blur-[2px]">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-[#18261b]/90 border border-[#c5a059]/60 text-[#dfb76c] text-[11px] font-semibold tracking-wider uppercase shadow-md">
                <ShieldCheck className="w-3.5 h-3.5 text-[#dfb76c]" />
                <span>{t.vslDossierTag}</span>
              </div>
              <button
                onClick={() => setHasStarted(true)}
                className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#f2d08a] via-[#c59b48] to-[#8d6c29] p-[3px] shadow-[0_0_40px_rgba(212,163,89,0.5)] animate-gold-pulse transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                aria-label={t.vslPlaySound}
                id="vsl-play-button"
              >
                <div className="w-full h-full rounded-full bg-[#0d140e] flex items-center justify-center border border-[#dfb76c]/40">
                  <Play className="w-8 h-8 sm:w-10 sm:h-10 text-[#f5d796] fill-[#f5d796] ml-1.5" />
                </div>
              </button>
              <div className="mt-5 space-y-1">
                <p className="text-sm sm:text-base font-semibold text-[#f8f5ee] tracking-wide flex items-center justify-center gap-2">
                  <Volume2 className="w-4 h-4 text-[#e6c278]" />
                  <span>{t.vslPlaySound}</span>
                </p>
                <p className="text-[11px] sm:text-xs text-[#b8afa0] max-w-sm mx-auto">{t.vslAutoplayNotice}</p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[10px] text-[#9ca3af] bg-[#0c140e]/80 px-2.5 py-1 rounded-md border border-white/10">
                <Activity className="w-3 h-3 text-emerald-400" />
                <span>{t.vslWebviewOptimized}</span>
              </div>
            </div>
          </>
        )}
      </div>

      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setShowContactModal(false)}>
          <div className="w-full max-w-md bg-[#0f1711] border border-[#c5a059]/40 rounded-2xl p-6 text-[#e3ded4] shadow-2xl relative" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2"><Mail className="w-5 h-5 text-[#dfb76c]" /><h3 className="font-display font-semibold text-lg text-[#f0e6d2]">{t.vslModalTitle}</h3></div>
              <button onClick={() => setShowContactModal(false)} className="text-neutral-400 hover:text-white text-xl leading-none">&times;</button>
            </div>
            <p className="text-sm text-[#b8afa0] leading-relaxed mb-4">{t.vslModalDesc}</p>
            <div className="bg-[#18261b] border border-[#c5a059]/30 rounded-xl p-4 mb-5 space-y-2">
              <div className="text-xs text-[#a39b8c]">{t.vslModalContactLabel}</div>
              <a href={`mailto:${TARGET_EMAIL}`} className="block text-sm sm:text-base font-semibold text-[#dfb76c] hover:underline break-all">{DISPLAY_EMAIL}</a>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowContactModal(false)} className="px-4 py-2 text-xs font-semibold text-neutral-300 hover:text-white bg-white/5 rounded-lg border border-white/10">{t.vslModalClose}</button>
              <a href={`mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(t.vslModalSubject)}`} className="px-4 py-2 text-xs font-semibold text-[#0d140e] bg-gradient-to-r from-[#dfb76c] to-[#c59b48] rounded-lg shadow">{t.vslModalCompose}</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
