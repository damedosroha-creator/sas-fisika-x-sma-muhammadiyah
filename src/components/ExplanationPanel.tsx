import React from 'react';
import { Lightbulb } from 'lucide-react';
import type { Question } from '../types/quiz';
import { buildExplanationNarration } from '../utils/quizLogic';
import { MathText } from './MathText';
import { MrJoNarratorBar } from './MrJoNarratorBar';

interface ExplanationPanelProps {
  question: Question;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ question }) => {
  const exp = question.explanation;
  const narrationScript = buildExplanationNarration(question);

  return (
    <div className="mt-4 rounded-xl border border-teal-200 bg-[#F8FAFA] p-4 sm:p-6 space-y-5 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
      <MrJoNarratorBar
        audioId={`explanation-${question.id}`}
        script={narrationScript}
        mode="explanation"
      />

      {/* 1. Kunci Jawaban */}
      <section className="rounded-xl bg-white border border-teal-200 p-3.5 sm:p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
          1. Kunci Jawaban
        </h4>
        <p className="mt-1 font-bold text-slate-900">
          <MathText text={exp.kunciJawaban} />
        </p>
      </section>

      {/* 2. Landasan Teori */}
      <section>
        <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
          2. Landasan Teori
        </h4>
        <p className="mt-1.5 text-slate-700">
          <MathText text={exp.landasanTeori} />
        </p>
      </section>

      {/* 3. Diketahui & 4. Ditanyakan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <section className="rounded-xl bg-white border border-slate-200 p-3.5 sm:p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
            3. Diketahui
          </h4>
          <ul className="mt-2 space-y-1.5 list-disc list-inside text-slate-700">
            {exp.diketahui.map((item, idx) => (
              <li key={idx}>
                <MathText text={item} />
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl bg-white border border-slate-200 p-3.5 sm:p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
            4. Ditanyakan
          </h4>
          <p className="mt-2 text-slate-700">
            <MathText text={exp.ditanyakan} />
          </p>
        </section>
      </div>

      {/* 5. Rumus yang Digunakan */}
      <section className="rounded-xl bg-white border border-slate-200 p-3.5 sm:p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
          5. Rumus yang Digunakan
        </h4>
        <div className="my-2 px-3 py-2 rounded-lg bg-[#F8FAFA] border border-slate-100">
          <MathText block text={exp.rumus.latex} />
        </div>
        <div className="mt-2 space-y-1 text-xs sm:text-sm text-slate-700">
          <p className="font-semibold text-slate-800">Keterangan:</p>
          <ul className="space-y-1 list-disc list-inside">
            {exp.rumus.keterangan.map((k, idx) => (
              <li key={idx}>
                <MathText text={k} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Penyelesaian Sistematis */}
      <section>
        <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
          6. Penyelesaian Sistematis
        </h4>
        <ol className="mt-2 space-y-2 list-decimal list-inside text-slate-800">
          {exp.penyelesaian.map((step, idx) => (
            <li key={idx} className="leading-relaxed">
              <MathText text={step} />
            </li>
          ))}
        </ol>
      </section>

      {/* 7. Analisis Konseptual */}
      <section>
        <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
          7. Analisis Konseptual
        </h4>
        <p className="mt-1.5 text-slate-700">
          <MathText text={exp.analisisKonseptual} />
        </p>
      </section>

      {/* 8. HIGHLIGHTS / INGAT KEMBALI */}
      <section className="rounded-xl bg-teal-50/70 border border-teal-200 p-3.5 sm:p-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-teal-900">
            8. HIGHLIGHTS / INGAT KEMBALI
          </h4>
        </div>
        <ul className="mt-2 space-y-1.5 list-disc list-inside text-teal-950 text-xs sm:text-sm">
          {exp.highlights.map((tip, idx) => (
            <li key={idx}>
              <MathText text={tip} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
