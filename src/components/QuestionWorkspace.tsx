import React from 'react';
import type { Question } from '../types/quiz';
import { OPTION_LETTERS, buildQuestionNarration } from '../utils/quizLogic';
import { MathText } from './MathText';
import { StimulusVisual } from './StimulusVisual';
import { MrJoNarratorBar } from './MrJoNarratorBar';

interface QuestionWorkspaceProps {
  question: Question;
  selectedOption: number | undefined;
  onSelectOption: (optionIndex: number) => void;
}

export const QuestionWorkspace: React.FC<QuestionWorkspaceProps> = ({
  question,
  selectedOption,
  onSelectOption,
}) => {
  const topicLabel =
    question.topic === 'pengukuran' ? 'Pengukuran' : 'Energi Terbarukan';
  const narrationScript = buildQuestionNarration(question);

  return (
    <main className="max-w-4xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6 pb-44 sm:pb-56">
      <article
        aria-label={`Soal nomor ${question.id}`}
        className="rounded-2xl bg-white border border-teal-100 shadow-xs p-4 sm:p-7 space-y-5"
      >
        {/* Unboxed clean metadata line */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600">
            <span className="font-bold text-teal-800 tabular-nums">
              Soal {question.id} / 30
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-slate-800">{topicLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{question.subtopic}</span>
          </div>
          <span className="text-xs font-semibold text-slate-500">
            Level {question.cognitiveLevel}
          </span>
        </div>

        {/* Mr. Jo Voice Narrator strictly at top of card */}
        <MrJoNarratorBar
          audioId={`question-${question.id}`}
          script={narrationScript}
          mode="question"
        />

        {/* Stimulus Text */}
        <div className="text-sm sm:text-base text-slate-800 leading-relaxed">
          <MathText text={question.stimulus.text} />
        </div>

        {/* Visual Stimulus (Photo / Precision SVG / Table) */}
        <StimulusVisual stimulus={question.stimulus} />

        {/* Question Prompt */}
        <div className="pt-1 text-[15px] sm:text-base font-semibold text-slate-900 leading-relaxed">
          <MathText text={question.prompt} />
        </div>

        {/* Vertical A-E Options (Touch-friendly, zero bottom controls below) */}
        <div className="space-y-2.5 pt-1" role="radiogroup" aria-label={`Pilihan jawaban soal ${question.id}`}>
          {question.options.map((optText, idx) => {
            const letter = OPTION_LETTERS[idx];
            const isSelected = selectedOption === idx;
            return (
              <button
                key={letter}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectOption(idx)}
                className={`w-full min-h-[52px] flex items-start gap-3 text-left p-3.5 sm:p-4 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-teal-50/90 border-teal-600 ring-1 ring-teal-600 text-slate-950'
                    : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-teal-50/30 text-slate-800'
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                    isSelected
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {letter}
                </span>
                <span className="text-sm sm:text-[15px] leading-relaxed flex-1">
                  <MathText text={optText} />
                </span>
              </button>
            );
          })}
        </div>
      </article>
    </main>
  );
};
