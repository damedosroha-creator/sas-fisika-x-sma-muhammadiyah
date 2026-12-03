import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import type { QuestionStimulus } from '../types/quiz';
import { MeasurementSvg } from './MeasurementSvgs';
import { PhysicsDiagramSvg } from './PhysicsDiagramSvgs';
import { MathText } from './MathText';

interface Props {
  stimulus: QuestionStimulus;
}

export const StimulusVisual: React.FC<Props> = ({ stimulus }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="space-y-3">
      {stimulus.imagePath && (
        <figure className="overflow-hidden rounded-xl border border-teal-100 bg-white">
          {!imgFailed ? (
            <img
              src={stimulus.imagePath}
              alt={stimulus.imageAlt || 'Ilustrasi stimulus soal fisika'}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-48 sm:h-64 object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-44 sm:h-52 bg-gradient-to-br from-teal-50 to-slate-100 flex flex-col items-center justify-center p-4 text-center">
              <ImageIcon className="w-8 h-8 text-teal-600 mb-2" aria-hidden="true" />
              <p className="text-sm font-medium text-slate-700">{stimulus.imageAlt}</p>
            </div>
          )}
          {stimulus.imageCaption && (
            <figcaption className="px-3.5 py-2 text-xs text-slate-600 bg-[#F8FAFA] border-t border-teal-100">
              {stimulus.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      {stimulus.visualType && (
        <div className="overflow-hidden rounded-xl border border-teal-100 bg-[#F8FAFA] p-2 sm:p-3">
          <MeasurementSvg type={stimulus.visualType} />
          <PhysicsDiagramSvg type={stimulus.visualType} />
        </div>
      )}

      {stimulus.table && (
        <div className="overflow-x-auto rounded-xl border border-teal-100 bg-white">
          {stimulus.table.caption && (
            <div className="px-3.5 py-2 text-xs font-semibold text-teal-900 bg-teal-50/70 border-b border-teal-100">
              <MathText text={stimulus.table.caption} />
            </div>
          )}
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-teal-100 bg-[#F8FAFA]">
                {stimulus.table.headers.map((header, idx) => (
                  <th
                    key={idx}
                    className="px-3 py-2.5 font-semibold text-slate-800 whitespace-nowrap"
                  >
                    <MathText text={header} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stimulus.table.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-teal-50/30 transition-colors">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3 py-2 text-slate-700 ${cIdx === 0 ? 'font-medium text-slate-900' : 'tabular-nums'}`}
                    >
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
