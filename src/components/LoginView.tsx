import React, { useState } from 'react';
import { BookOpen, ArrowRight, RotateCcw, Check } from 'lucide-react';
import type { StudentProfile } from '../types/quiz';
import { validateStudentLogin } from '../utils/quizLogic';

const CLASS_OPTIONS = [
  'X.1',
  'X.2',
  'X.3',
  'X.4',
  'X.5',
  'X.6',
  'X.7',
  'X.8',
  'X.9',
  'X.10',
];

interface LoginViewProps {
  mode: 'login' | 'intro';
  student?: StudentProfile;
  savedAnsweredCount?: number;
  onLoginSubmit: (student: StudentProfile) => void;
  onStartQuiz: () => void;
  onSwitchStudent: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  mode,
  student,
  savedAnsweredCount = 0,
  onLoginSubmit,
  onStartQuiz,
  onSwitchStudent,
}) => {
  const [fullName, setFullName] = useState(student?.fullName || '');
  const [selectedClass, setSelectedClass] = useState(
    student?.className && CLASS_OPTIONS.includes(student.className)
      ? student.className
      : student?.className
      ? 'custom'
      : 'X.1'
  );
  const [customClass, setCustomClass] = useState(
    student?.className && !CLASS_OPTIONS.includes(student.className) ? student.className : ''
  );
  const [errors, setErrors] = useState<{ fullName?: string; className?: string }>({});

  const effectiveClass = selectedClass === 'custom' ? customClass : selectedClass;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateStudentLogin(fullName, effectiveClass);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    onLoginSubmit({
      fullName: fullName.trim(),
      className: effectiveClass.trim(),
    });
  };

  return (
    <div className="min-h-screen bg-[#F7FAFA] px-4 pt-6 sm:pt-10 pb-40">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* School Identity Header Card */}
        <header className="rounded-2xl bg-white border border-teal-100 p-6 sm:p-8 shadow-xs">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
                SMA MUHAMMADIYAH BATAM
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
                LATIHAN SUMATIF AKHIR SEMESTER
              </h1>
              <p className="text-base sm:text-lg font-bold text-teal-700">
                FISIKA KELAS X
              </p>
              <p className="text-sm text-slate-600 italic pt-1">
                &ldquo;Belajar, Bernalar, dan Memahami Fisika&rdquo;
              </p>
            </div>
            <div className="hidden sm:flex w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6 text-teal-700" aria-hidden="true" />
            </div>
          </div>
        </header>

        {mode === 'login' ? (
          <section
            aria-labelledby="login-heading"
            className="rounded-2xl bg-white border border-teal-100 p-6 sm:p-8 shadow-xs"
          >
            <h2 id="login-heading" className="text-lg sm:text-xl font-bold text-slate-900">
              Identitas Siswa
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Masukkan nama lengkap dan kelas Anda untuk memulai latihan atau melanjutkan progress yang tersimpan.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="student-fullname"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Nama Lengkap Siswa <span className="text-rose-600">*</span>
                </label>
                <input
                  id="student-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  placeholder="Contoh: Muhammad Rizky Pratama"
                  autoComplete="name"
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-600"
                />
                {errors.fullName && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="student-class"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Kelas <span className="text-rose-600">*</span>
                </label>
                <select
                  id="student-class"
                  value={selectedClass}
                  onChange={(e) => {
                    setSelectedClass(e.target.value);
                    if (errors.className) setErrors((prev) => ({ ...prev, className: undefined }));
                  }}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-600"
                >
                  {CLASS_OPTIONS.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                  <option value="custom">Isi Kelas Lainnya...</option>
                </select>

                {selectedClass === 'custom' && (
                  <input
                    id="student-custom-class"
                    type="text"
                    aria-label="Nama Kelas Lainnya"
                    value={customClass}
                    onChange={(e) => {
                      setCustomClass(e.target.value);
                      if (errors.className) setErrors((prev) => ({ ...prev, className: undefined }));
                    }}
                    placeholder="Masukkan nama kelas, misal: X IPA 1"
                    className="mt-2.5 w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-base focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-600"
                  />
                )}

                {errors.className && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.className}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-bold transition-colors cursor-pointer"
                >
                  LANJUTKAN
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </section>
        ) : (
          <section
            aria-labelledby="intro-heading"
            className="rounded-2xl bg-white border border-teal-100 p-6 sm:p-8 shadow-xs space-y-5"
          >
            {/* Top actions strictly at top of card */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-teal-100">
              <button
                type="button"
                onClick={onStartQuiz}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm sm:text-base font-bold transition-colors cursor-pointer"
              >
                {savedAnsweredCount > 0 ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onSwitchStudent}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Ganti Identitas Siswa
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F8FAFA] rounded-xl border border-teal-100 p-4">
              <div>
                <p className="text-xs text-slate-500">Nama Siswa</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">{student?.fullName}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Kelas</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">{student?.className}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Jumlah Soal</p>
                <p className="text-sm font-bold text-teal-700 mt-0.5 tabular-nums">30 Soal Pilihan Ganda</p>
              </div>
            </div>

            <div>
              <h2 id="intro-heading" className="text-base font-bold text-slate-900">
                Petunjuk Pengerjaan
              </h2>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700 leading-relaxed">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Soal terdiri atas <strong>18 soal Pengukuran</strong> dan <strong>12 soal Energi Terbarukan</strong> dengan 5 pilihan jawaban (A–E).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Setiap jawaban yang dipilih otomatis tersimpan di perangkat Anda. Seluruh tombol navigasi dan kumpulkan jawaban berada di bagian atas layar.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Gunakan fitur <strong>Bimbingan Mr Jo</strong> di bagian atas soal bila ingin mendengarkan pembacaan soal secara langsung.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Nilai akhir beserta pembahasan mendalam setiap nomor akan terbuka setelah Anda menekan tombol <strong>KUMPULKAN JAWABAN</strong>.
                  </span>
                </li>
              </ul>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
