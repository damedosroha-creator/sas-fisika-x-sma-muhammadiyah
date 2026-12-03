import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  RotateCcw,
  Send,
  ChevronUp,
} from 'lucide-react';
import type { Question, StudentProfile } from '../types/quiz';

interface TopControlBarProps {
  student: StudentProfile;
  questions: Question[];
  currentIndex: number;
  answers: Record<number, number>;
  answeredCount: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex: (index: number) => void;
  onRequestReset: () => void;
  onRequestSubmit: () => void;
}

export const TopControlBar: React.FC<TopControlBarProps> = ({
  student,
  questions,
  currentIndex,
  answers,
  answeredCount,
  onPrev,
  onNext,
  onSelectIndex,
  onRequestReset,
  onRequestSubmit,
}) => {
  const [gridOpen, setGridOpen] = useState(false);
  const total = questions.length;
  const progressPct = Math.round((answeredCount / total) * 100);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-teal-100 shadow-xs">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-2.5 pb-2 space-y-2">
        {/* Row 1: Identity + Progress + Reset + Submit */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
              SAS Fisika X · SMA Muhammadiyah Batam
            </p>
            <p className="text-[11px] sm:text-xs text-slate-600 truncate">
              {student.fullName} ({student.className}) ·{' '}
              <span className="font-semibold text-teal-700 tabular-nums">
                Terjawab {answeredCount}/{total}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onRequestReset}
              title="Reset Progress"
              aria-label="Reset Progress"
              className="min-h-[40px] inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-700 hover:text-rose-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">RESET PROGRESS</span>
              <span className="sm:hidden">Reset</span>
            </button>

            <button
              type="button"
              onClick={onRequestSubmit}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>KUMPULKAN JAWABAN</span>
            </button>
          </div>
        </div>

        {/* Row 2: Navigation (Prev, Grid Selector Toggle, Next) */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={onPrev}
            aria-label="Soal Sebelumnya"
            className="min-h-[42px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-teal-200 bg-white hover:bg-teal-50 disabled:opacity-40 disabled:hover:bg-white text-teal-900 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            onClick={() => setGridOpen((v) => !v)}
            aria-expanded={gridOpen}
            aria-label={`Pilih Nomor Soal, saat ini Soal ${currentIndex + 1} dari ${total}`}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            {gridOpen ? (
              <ChevronUp className="w-4 h-4 text-teal-700" aria-hidden="true" />
            ) : (
              <Grid3X3 className="w-4 h-4 text-teal-700" aria-hidden="true" />
            )}
            <span>
              Soal {currentIndex + 1} / {total}
            </span>
          </button>

          <button
            type="button"
            disabled={currentIndex === total - 1}
            onClick={onNext}
            aria-label="Soal Berikutnya"
            className="min-h-[42px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-teal-200 bg-white hover:bg-teal-50 disabled:opacity-40 disabled:hover:bg-white text-teal-900 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Berikutnya</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Progress Bar */}
        <div
          className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progress pengerjaan soal"
        >
          <div
            className="h-full bg-teal-600 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Expandable Top Question Selector Grid (strictly at top under header) */}
        {gridOpen && (
          <div className="pt-2 pb-2 border-t border-teal-100 max-h-[60vh] overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">
                Navigasi Nomor Soal (1–18 Pengukuran · 19–30 Energi Terbarukan)
              </span>
              <span className="tabular-nums">
                Hijau = Terjawab · Bingkai Tebal = Aktif
              </span>
            </div>
            <div className="grid grid-cols-6 sm:grid-cols-10 gap-1.5">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = answers[q.id] !== undefined && answers[q.id] !== null;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      onSelectIndex(idx);
                      setGridOpen(false);
                    }}
                    aria-label={`Buka Soal ${q.id}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}`}
                    className={`min-h-[40px] rounded-lg text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-slate-900 text-white ring-2 ring-teal-500'
                        : isAnswered
                        ? 'bg-teal-600 text-white hover:bg-teal-700'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-teal-50'
                    }`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
