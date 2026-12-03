import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import type { Question, QuizResults, StudentProfile } from '../types/quiz';
import { OPTION_LETTERS } from '../utils/quizLogic';
import { mrJoNarrator } from '../utils/speechNarrator';
import { MathText } from './MathText';
import { StimulusVisual } from './StimulusVisual';
import { ExplanationPanel } from './ExplanationPanel';

interface ResultsViewProps {
  student: StudentProfile;
  questions: Question[];
  answers: Record<number, number>;
  results: QuizResults;
  onRequestReset: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'unanswered';

export const ResultsView: React.FC<ResultsViewProps> = ({
  student,
  questions,
  answers,
  results,
  onRequestReset,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [openExplanations, setOpenExplanations] = useState<Record<number, boolean>>({});

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const chosen = answers[q.id];
      const isUnanswered = chosen === undefined || chosen === null;
      const isCorrect = !isUnanswered && chosen === q.correctIndex;
      if (filter === 'correct') return isCorrect;
      if (filter === 'wrong') return !isUnanswered && !isCorrect;
      if (filter === 'unanswered') return isUnanswered;
      return true;
    });
  }, [questions, answers, filter]);

  const toggleExplanation = (questionId: number) => {
    setOpenExplanations((prev) => {
      const nextOpen = !prev[questionId];
      if (!nextOpen) {
        const current = mrJoNarrator.getState();
        if (current.activeId === `explanation-${questionId}`) {
          mrJoNarrator.stop();
        }
      }
      return { ...prev, [questionId]: nextOpen };
    });
  };

  const scrollToQuestion = (questionId: number) => {
    setFilter('all');
    setTimeout(() => {
      const el = document.getElementById(`review-soal-${questionId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  return (
    <div className="min-h-screen bg-[#F7FAFA]">
      {/* Sticky Top Header strictly holding all navigation, filter & reset buttons */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-teal-100 shadow-xs">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                HASIL LATIHAN SAS FISIKA X · SMA MUHAMMADIYAH BATAM
              </p>
              <p className="text-[11px] sm:text-xs text-slate-600 truncate">
                {student.fullName} ({student.className}) · Nilai Akhir:{' '}
                <span className="font-bold text-teal-700 tabular-nums">
                  {results.score.toFixed(1).replace(/\.0$/, '').replace('.', ',')} / 100
                </span>
              </p>
            </div>

            <button
              type="button"
              onClick={onRequestReset}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-700 hover:text-rose-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>RESET PROGRESS</span>
            </button>
          </div>

          {/* Filter Tabs at top */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {(
              [
                { id: 'all', label: `Semua (${results.totalQuestions})` },
                { id: 'correct', label: `Benar (${results.correctCount})` },
                { id: 'wrong', label: `Salah (${results.wrongCount})` },
                { id: 'unanswered', label: `Kosong (${results.unansweredCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                  filter === tab.id
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-teal-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-3 sm:px-6 pt-5 pb-44 sm:pb-56 space-y-6">
        {/* Evaluation Summary Card */}
        <section
          aria-labelledby="summary-heading"
          className="rounded-2xl bg-white border border-teal-100 shadow-xs p-5 sm:p-7 space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                Rekapitulasi Hasil Evaluasi
              </p>
              <h1 id="summary-heading" className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                {student.fullName}
              </h1>
              <p className="text-sm text-slate-600">
                Kelas {student.className} · Jawaban Terkunci
              </p>
            </div>

            <div className="rounded-xl bg-teal-50 border border-teal-200 px-5 py-3 text-right">
              <p className="text-xs font-semibold text-teal-800">Nilai Akhir (0–100)</p>
              <p className="text-3xl font-extrabold text-teal-700 tabular-nums">
                {results.score.toFixed(1).replace(/\.0$/, '').replace('.', ',')}
              </p>
              <p className="text-xs font-medium text-teal-900 tabular-nums">
                Keberhasilan: {results.percentage.toFixed(1).replace(/\.0$/, '').replace('.', ',')}%
              </p>
            </div>
          </div>

          {/* 4 Summary Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-[#F8FAFA] border border-slate-200 p-3.5">
              <p className="text-xs text-slate-500">Jumlah Soal</p>
              <p className="text-xl font-bold text-slate-900 mt-1 tabular-nums">
                {results.totalQuestions}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3.5">
              <p className="text-xs text-emerald-800">Jawaban Benar</p>
              <p className="text-xl font-bold text-emerald-700 mt-1 tabular-nums">
                {results.correctCount}
              </p>
            </div>
            <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-3.5">
              <p className="text-xs text-rose-800">Jawaban Salah</p>
              <p className="text-xl font-bold text-rose-700 mt-1 tabular-nums">
                {results.wrongCount}
              </p>
            </div>
            <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5">
              <p className="text-xs text-amber-800">Soal Kosong</p>
              <p className="text-xl font-bold text-amber-700 mt-1 tabular-nums">
                {results.unansweredCount}
              </p>
            </div>
          </div>

          {/* Lists of Correct / Wrong / Unanswered Numbers */}
          <div className="space-y-3 pt-1 text-xs sm:text-sm">
            <div>
              <p className="font-semibold text-emerald-800 mb-1.5">
                Nomor Soal Benar ({results.correctNumbers.length}):
              </p>
              {results.correctNumbers.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {results.correctNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => scrollToQuestion(num)}
                      className="min-w-[34px] min-h-[34px] px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold tabular-nums cursor-pointer"
                    >
                      {num}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500">Belum ada soal yang dijawab benar.</p>
              )}
            </div>

            <div>
              <p className="font-semibold text-rose-800 mb-1.5">
                Nomor Soal Salah ({results.wrongNumbers.length}):
              </p>
              {results.wrongNumbers.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {results.wrongNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => scrollToQuestion(num)}
                      className="min-w-[34px] min-h-[34px] px-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold tabular-nums cursor-pointer"
                    >
                      {num}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500">Tidak ada jawaban salah.</p>
              )}
            </div>

            <div>
              <p className="font-semibold text-amber-800 mb-1.5">
                Nomor Soal Belum Dijawab / Kosong ({results.unansweredNumbers.length}):
              </p>
              {results.unansweredNumbers.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {results.unansweredNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => scrollToQuestion(num)}
                      className="min-w-[34px] min-h-[34px] px-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold tabular-nums cursor-pointer"
                    >
                      {num}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500">Seluruh 30 soal telah dijawab.</p>
              )}
            </div>
          </div>
        </section>

        {/* Detailed Locked Questions + Individual Explanation Toggle */}
        <section aria-label="Pembahasan Setiap Soal" className="space-y-5">
          {filteredQuestions.length === 0 ? (
            <div className="rounded-2xl bg-white border border-teal-100 p-8 text-center text-slate-600 text-sm">
              Tidak ada soal pada kategori filter yang dipilih.
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const chosen = answers[q.id];
              const isUnanswered = chosen === undefined || chosen === null;
              const isCorrect = !isUnanswered && chosen === q.correctIndex;
              const isOpen = !!openExplanations[q.id];

              return (
                <article
                  key={q.id}
                  id={`review-soal-${q.id}`}
                  className="scroll-mt-28 rounded-2xl bg-white border border-teal-100 shadow-xs p-4 sm:p-6 space-y-4"
                >
                  {/* Top of review card: Status + Toggle Explanation button */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                      <span className="font-bold text-slate-900 tabular-nums">
                        Soal {q.id} / 30
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-600">{q.subtopic}</span>
                      <span aria-hidden="true">·</span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          Benar
                        </span>
                      ) : isUnanswered ? (
                        <span className="inline-flex items-center gap-1 font-bold text-amber-700">
                          <MinusCircle className="w-4 h-4" aria-hidden="true" />
                          Kosong
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-bold text-rose-700">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          Salah
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExplanation(q.id)}
                      aria-expanded={isOpen}
                      className={`min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isOpen
                          ? 'bg-slate-800 hover:bg-slate-900 text-white'
                          : 'bg-teal-600 hover:bg-teal-700 text-white'
                      }`}
                    >
                      {isOpen ? (
                        <>
                          <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          TUTUP PEMBAHASAN
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          BUKA PEMBAHASAN
                        </>
                      )}
                    </button>
                  </div>

                  {/* Stimulus & Prompt */}
                  <div className="text-sm text-slate-700 leading-relaxed">
                    <MathText text={q.stimulus.text} />
                  </div>
                  <StimulusVisual stimulus={q.stimulus} />
                  <div className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-relaxed">
                    <MathText text={q.prompt} />
                  </div>

                  {/* Locked Options Summary */}
                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const letter = OPTION_LETTERS[idx];
                      const isRightOption = idx === q.correctIndex;
                      const isUserChoice = idx === chosen;

                      let rowStyle = 'bg-white border-slate-200 text-slate-700';
                      if (isRightOption) {
                        rowStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                      } else if (isUserChoice && !isRightOption) {
                        rowStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                      }

                      return (
                        <div
                          key={letter}
                          className={`flex items-start gap-3 p-3 rounded-xl border text-xs sm:text-sm ${rowStyle}`}
                        >
                          <span
                            className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                              isRightOption
                                ? 'bg-emerald-600 text-white'
                                : isUserChoice
                                ? 'bg-rose-600 text-white'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {letter}
                          </span>
                          <div className="flex-1 leading-relaxed">
                            <MathText text={opt} />
                            {isRightOption && (
                              <span className="ml-2 text-xs font-bold text-emerald-700">
                                (Kunci Jawaban)
                              </span>
                            )}
                            {isUserChoice && !isRightOption && (
                              <span className="ml-2 text-xs font-bold text-rose-700">
                                (Pilihan Anda)
                              </span>
                            )}
                            {isUserChoice && isRightOption && (
                              <span className="ml-2 text-xs font-bold text-emerald-700">
                                · Pilihan Anda
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Collapsible 8-part Explanation directly underneath */}
                  {isOpen && <ExplanationPanel question={q} />}
                </article>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
};
