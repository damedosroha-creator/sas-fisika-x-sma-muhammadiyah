import React from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface TopModalProps {
  open: boolean;
  variant: 'submit' | 'reset';
  answeredCount?: number;
  unansweredCount?: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export const TopModal: React.FC<TopModalProps> = ({
  open,
  variant,
  answeredCount = 0,
  unansweredCount = 0,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  const isSubmit = variant === 'submit';

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-start justify-center pt-4 sm:pt-8 px-3 sm:px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="top-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-teal-100 shadow-xl p-5 sm:p-6">
        <div className="flex items-start gap-3">
          {isSubmit ? (
            <CheckCircle2 className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div className="min-w-0 flex-1">
            <h2 id="top-modal-title" className="text-base sm:text-lg font-bold text-slate-900">
              {isSubmit
                ? 'Apakah Anda yakin ingin mengumpulkan seluruh jawaban?'
                : 'Reset Progress Latihan?'}
            </h2>

            {isSubmit ? (
              <div className="mt-3 space-y-1.5 text-sm text-slate-700">
                <p className="flex items-center justify-between py-1 border-b border-slate-100">
                  <span>Jumlah soal terjawab</span>
                  <span className="font-bold text-teal-700 tabular-nums">{answeredCount} soal</span>
                </p>
                <p className="flex items-center justify-between py-1">
                  <span>Jumlah soal belum terjawab</span>
                  <span className="font-bold text-amber-700 tabular-nums">{unansweredCount} soal</span>
                </p>
                <p className="pt-2 text-xs text-slate-500">
                  Setelah dikumpulkan, jawaban terkunci dan Anda dapat melihat nilai serta pembahasan lengkap setiap soal.
                </p>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-600">
                Seluruh jawaban yang telah tersimpan pada sesi ini akan dihapus dan latihan kembali ke awal.
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
              >
                {isSubmit ? 'KEMBALI' : 'BATAL'}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-white text-sm font-semibold transition-colors cursor-pointer ${
                  isSubmit
                    ? 'bg-teal-600 hover:bg-teal-700'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {isSubmit ? 'YA, KUMPULKAN' : 'YA, RESET'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
