import React, { useEffect, useState } from 'react';
import { Volume2, Pause, Play, RotateCcw, Square } from 'lucide-react';
import { mrJoNarrator, type NarratorStatus } from '../utils/speechNarrator';

interface Props {
  audioId: string;
  script: string;
  mode: 'question' | 'explanation';
}

export const MrJoNarratorBar: React.FC<Props> = ({ audioId, script, mode }) => {
  const [narratorState, setNarratorState] = useState<{
    status: NarratorStatus;
    activeId: string | null;
  }>(() => mrJoNarrator.getState());
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [supported] = useState<boolean>(() => mrJoNarrator.isSupported());

  useEffect(() => {
    const unsub = mrJoNarrator.subscribe(() => {
      setNarratorState(mrJoNarrator.getState());
    });
    const refreshVoices = () => {
      const info = mrJoNarrator.getVoiceInfo();
      setVoiceNotice(info.notice);
    };
    refreshVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
    }
    return () => {
      unsub();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.removeEventListener?.('voiceschanged', refreshVoices);
      }
    };
  }, []);

  const isThisActive = narratorState.activeId === audioId;
  const status: NarratorStatus = isThisActive ? narratorState.status : 'idle';
  const primaryLabel = mode === 'question' ? 'PUTAR SOAL' : 'DENGARKAN PEMBAHASAN';

  return (
    <div className="rounded-xl border border-teal-200/80 bg-teal-50/50 px-3.5 py-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
          <span className="text-xs font-bold tracking-wide text-teal-900 uppercase whitespace-nowrap">
            BIMBINGAN MR JO
          </span>
          {status === 'playing' && (
            <span className="text-xs text-teal-700 font-medium">· Sedang membacakan</span>
          )}
          {status === 'paused' && (
            <span className="text-xs text-amber-700 font-medium">· Dijeda</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {status === 'idle' && (
            <button
              type="button"
              disabled={!supported}
              onClick={() => mrJoNarrator.play(audioId, script)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              {primaryLabel}
            </button>
          )}

          {status === 'playing' && (
            <button
              type="button"
              onClick={() => mrJoNarrator.pause()}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              JEDA
            </button>
          )}

          {status === 'paused' && (
            <button
              type="button"
              onClick={() => mrJoNarrator.resume()}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              LANJUTKAN
            </button>
          )}

          <button
            type="button"
            disabled={!supported}
            onClick={() => mrJoNarrator.play(audioId, script)}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white hover:bg-teal-50 text-teal-800 border border-teal-200 disabled:opacity-50 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            ULANGI
          </button>

          {isThisActive && (
            <button
              type="button"
              onClick={() => mrJoNarrator.stop()}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5" aria-hidden="true" />
              HENTIKAN
            </button>
          )}
        </div>
      </div>

      {voiceNotice && (
        <p className="mt-1.5 text-[11px] text-slate-600 leading-snug">
          Catatan suara: {voiceNotice}
        </p>
      )}
    </div>
  );
};
