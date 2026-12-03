import type {
  Question,
  QuizResults,
  QuizSessionState,
  StorageLike,
  StudentProfile,
} from '../types/quiz';

export const TOTAL_QUESTIONS = 30;
export const ACTIVE_SESSION_POINTER_KEY = 'sas_fisika_x_active_session_v1';
export const SESSION_KEY_PREFIX = 'sas_fisika_x_session_v1_';

export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function normalizeStudentKey(student: StudentProfile): string {
  const cleanName = student.fullName.trim().toLowerCase().replace(/\s+/g, '_');
  const cleanClass = student.className.trim().toLowerCase().replace(/\s+/g, '_');
  return `${cleanName}__${cleanClass}`.replace(/[^a-z0-9_]/g, '');
}

export function getSessionStorageKey(sessionId: string): string {
  return `${SESSION_KEY_PREFIX}${sessionId}`;
}

export function validateStudentLogin(
  fullName: string,
  className: string
): { valid: boolean; errors: { fullName?: string; className?: string } } {
  const errors: { fullName?: string; className?: string } = {};
  const trimmedName = fullName.trim();
  const trimmedClass = className.trim();

  if (!trimmedName) {
    errors.fullName = 'Nama lengkap siswa wajib diisi.';
  } else if (trimmedName.length < 3) {
    errors.fullName = 'Nama lengkap minimal terdiri dari 3 karakter.';
  }

  if (!trimmedClass) {
    errors.className = 'Kelas wajib dipilih atau diisi.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createInitialSession(student: StudentProfile): QuizSessionState {
  const sessionId = normalizeStudentKey(student) || 'siswa_umum';
  return {
    sessionId,
    student: {
      fullName: student.fullName.trim(),
      className: student.className.trim(),
    },
    phase: 'intro',
    currentQuestionIndex: 0,
    answers: {},
    submitted: false,
    updatedAt: Date.now(),
  };
}

export function saveSessionToStorage(
  state: QuizSessionState,
  storage: StorageLike
): void {
  try {
    const key = getSessionStorageKey(state.sessionId);
    const payload: QuizSessionState = {
      ...state,
      updatedAt: Date.now(),
    };
    storage.setItem(key, JSON.stringify(payload));
    storage.setItem(ACTIVE_SESSION_POINTER_KEY, state.sessionId);
  } catch {
    // Ignore quota or unavailable storage errors gracefully
  }
}

export function loadActiveSessionFromStorage(
  storage: StorageLike
): QuizSessionState | null {
  try {
    const activeId = storage.getItem(ACTIVE_SESSION_POINTER_KEY);
    if (!activeId) return null;
    return loadSessionById(activeId, storage);
  } catch {
    return null;
  }
}

export function loadSessionById(
  sessionId: string,
  storage: StorageLike
): QuizSessionState | null {
  try {
    const raw = storage.getItem(getSessionStorageKey(sessionId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as QuizSessionState;
    if (!parsed || !parsed.student || !parsed.student.fullName) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearSessionFromStorage(
  sessionId: string,
  storage: StorageLike
): void {
  try {
    storage.removeItem(getSessionStorageKey(sessionId));
    const currentActive = storage.getItem(ACTIVE_SESSION_POINTER_KEY);
    if (currentActive === sessionId) {
      storage.removeItem(ACTIVE_SESSION_POINTER_KEY);
    }
  } catch {
    // Ignore storage removal errors
  }
}

export function calculateQuizResults(
  questions: Question[],
  answers: Record<number, number>
): QuizResults {
  const totalQuestions = questions.length;
  const correctNumbers: number[] = [];
  const wrongNumbers: number[] = [];
  const unansweredNumbers: number[] = [];

  for (const q of questions) {
    const chosen = answers[q.id];
    if (chosen === undefined || chosen === null) {
      unansweredNumbers.push(q.id);
    } else if (chosen === q.correctIndex) {
      correctNumbers.push(q.id);
    } else {
      wrongNumbers.push(q.id);
    }
  }

  const correctCount = correctNumbers.length;
  const wrongCount = wrongNumbers.length;
  const unansweredCount = unansweredNumbers.length;
  const rawScore = totalQuestions > 0 ? (correctCount / totalQuestions) * 100 : 0;
  const score = Math.round(rawScore * 100) / 100;
  const percentage = score;

  return {
    totalQuestions,
    correctCount,
    wrongCount,
    unansweredCount,
    score,
    percentage,
    correctNumbers,
    wrongNumbers,
    unansweredNumbers,
  };
}

export function countAnswered(
  questions: Question[],
  answers: Record<number, number>
): { answered: number; unanswered: number } {
  let answered = 0;
  for (const q of questions) {
    if (answers[q.id] !== undefined && answers[q.id] !== null) {
      answered += 1;
    }
  }
  return {
    answered,
    unanswered: Math.max(0, questions.length - answered),
  };
}

export function formatMathForSpeech(text: string): string {
  return text
    .replace(/\$\$/g, ' ')
    .replace(/\$/g, ' ')
    .replace(/\\rho\s*=\s*\\frac\{m\}\{V\}/gi, 'rho sama dengan massa dibagi volume')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 dibagi $2')
    .replace(/\^\\circ\s*\\text\{C\}/g, ' derajat Celsius')
    .replace(/\^\\circ/g, ' derajat')
    .replace(/\\circ/g, ' derajat')
    .replace(/\\rightarrow/g, ' menjadi ')
    .replace(/\\implies/g, ' maka ')
    .replace(/\\eta/g, 'efisiensi eta')
    .replace(/\\rho/g, 'rho')
    .replace(/\\Delta\s*x/g, 'delta x')
    .replace(/\\Delta/g, 'delta')
    .replace(/\\theta/g, 'teta')
    .replace(/\\Omega/g, 'ohm')
    .replace(/\\pm/g, 'kurang lebih')
    .replace(/\\times/g, 'kali')
    .replace(/\\cdot/g, 'kali')
    .replace(/\\approx/g, 'mendekati')
    .replace(/\\propto/g, 'sebanding dengan')
    .replace(/\\le/g, 'kurang dari atau sama dengan')
    .replace(/\\ge/g, 'lebih dari atau sama dengan')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/m\^3\/s|m³\/s/g, 'meter kubik per detik')
    .replace(/kg\/m\^3|kg\/m³/g, 'kilogram per meter kubik')
    .replace(/cm\^3|cm³/g, 'sentimeter kubik')
    .replace(/m\/s\^2|m\/s²/g, 'meter per detik kuadrat')
    .replace(/m\/s/g, 'meter per detik')
    .replace(/W\/m\^2|W\/m²/g, 'watt per meter persegi')
    .replace(/\^2/g, ' kuadrat')
    .replace(/\^3/g, ' pangkat tiga')
    .replace(/°C/g, ' derajat Celsius')
    .replace(/°/g, ' derajat')
    .replace(/\\[,;! ]/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildQuestionNarration(question: Question): string {
  const letters = OPTION_LETTERS;
  const optionsSpoken = question.options
    .map((opt, idx) => `Pilihan ${letters[idx]}: ${formatMathForSpeech(opt)}.`)
    .join(' ');
  return `${formatMathForSpeech(question.mrJoQuestionScript)} ${optionsSpoken}`;
}

export function buildExplanationNarration(question: Question): string {
  return formatMathForSpeech(question.mrJoExplanationScript);
}

export function validateQuestionBank(questions: Question[]): string[] {
  const issues: string[] = [];
  if (questions.length !== TOTAL_QUESTIONS) {
    issues.push(`Expected ${TOTAL_QUESTIONS} questions, got ${questions.length}`);
  }
  const pengukuranCount = questions.filter((q) => q.topic === 'pengukuran').length;
  const energiCount = questions.filter((q) => q.topic === 'energi_terbarukan').length;
  if (pengukuranCount !== 18) {
    issues.push(`Expected 18 pengukuran questions, got ${pengukuranCount}`);
  }
  if (energiCount !== 12) {
    issues.push(`Expected 12 energi_terbarukan questions, got ${energiCount}`);
  }

  const seenIds = new Set<number>();
  for (const q of questions) {
    if (seenIds.has(q.id)) {
      issues.push(`Duplicate question id: ${q.id}`);
    }
    seenIds.add(q.id);
    if (q.options.length !== 5) {
      issues.push(`Question ${q.id} does not have 5 options`);
    }
    if (q.correctIndex < 0 || q.correctIndex > 4) {
      issues.push(`Question ${q.id} has invalid correctIndex ${q.correctIndex}`);
    }
    if (!q.stimulus.text.trim()) {
      issues.push(`Question ${q.id} missing stimulus text`);
    }
    if (!q.prompt.trim()) {
      issues.push(`Question ${q.id} missing prompt`);
    }
    if (!q.mrJoQuestionScript.trim() || !q.mrJoExplanationScript.trim()) {
      issues.push(`Question ${q.id} missing Mr Jo audio script`);
    }
    const exp = q.explanation;
    if (
      !exp.kunciJawaban.trim() ||
      !exp.landasanTeori.trim() ||
      exp.diketahui.length === 0 ||
      !exp.ditanyakan.trim() ||
      !exp.rumus.latex.trim() ||
      exp.penyelesaian.length === 0 ||
      !exp.analisisKonseptual.trim() ||
      exp.highlights.length === 0
    ) {
      issues.push(`Question ${q.id} has incomplete 8-part explanation`);
    }
  }
  return issues;
}
