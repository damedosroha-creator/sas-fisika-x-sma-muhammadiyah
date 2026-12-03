import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import {
  buildExplanationNarration,
  buildQuestionNarration,
  calculateQuizResults,
  clearSessionFromStorage,
  countAnswered,
  createInitialSession,
  formatMathForSpeech,
  loadActiveSessionFromStorage,
  loadSessionById,
  saveSessionToStorage,
  validateQuestionBank,
  validateStudentLogin,
} from './quizLogic';
import type { StorageLike } from '../types/quiz';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

test('question bank has exact 30 valid questions (18 Pengukuran + 12 Energi Terbarukan)', () => {
  const issues = validateQuestionBank(QUESTIONS);
  assert.deepEqual(issues, []);
  assert.equal(QUESTIONS.length, 30);
  assert.equal(QUESTIONS[0].id, 1);
  assert.equal(QUESTIONS[29].id, 30);
});

test('all explanation keys match correctIndex option letter', () => {
  const letters = ['A', 'B', 'C', 'D', 'E'];
  for (const q of QUESTIONS) {
    const expectedPrefix = `${letters[q.correctIndex]}.`;
    assert.ok(
      q.explanation.kunciJawaban.startsWith(expectedPrefix),
      `Question ${q.id} kunciJawaban "${q.explanation.kunciJawaban}" should start with "${expectedPrefix}"`
    );
  }
});

test('student login validation rejects empty or too-short fields', () => {
  assert.equal(validateStudentLogin('', 'X.1').valid, false);
  assert.equal(validateStudentLogin('Al', 'X.1').valid, false);
  assert.equal(validateStudentLogin('Ahmad Fauzan', '').valid, false);
  assert.equal(validateStudentLogin('Ahmad Fauzan', 'X.3').valid, true);
});

test('scoring calculation follows (correct / 30) * 100 accurately', () => {
  const answers: Record<number, number> = {};
  // Answer first 15 correctly, next 5 wrongly, leave 10 blank
  for (let i = 0; i < 15; i += 1) {
    answers[QUESTIONS[i].id] = QUESTIONS[i].correctIndex;
  }
  for (let i = 15; i < 20; i += 1) {
    answers[QUESTIONS[i].id] = (QUESTIONS[i].correctIndex + 1) % 5;
  }
  const results = calculateQuizResults(QUESTIONS, answers);
  assert.equal(results.totalQuestions, 30);
  assert.equal(results.correctCount, 15);
  assert.equal(results.wrongCount, 5);
  assert.equal(results.unansweredCount, 10);
  assert.equal(results.score, 50);
  assert.equal(results.percentage, 50);
  assert.equal(results.correctNumbers.length, 15);
  assert.equal(results.wrongNumbers.length, 5);
  assert.equal(results.unansweredNumbers.length, 10);

  // Full score check
  const allCorrect: Record<number, number> = {};
  for (const q of QUESTIONS) {
    allCorrect[q.id] = q.correctIndex;
  }
  assert.equal(calculateQuizResults(QUESTIONS, allCorrect).score, 100);
});

test('countAnswered tracks answered vs remaining questions', () => {
  assert.deepEqual(countAnswered(QUESTIONS, {}), { answered: 0, unanswered: 30 });
  assert.deepEqual(countAnswered(QUESTIONS, { 1: 0, 19: 2 }), { answered: 2, unanswered: 28 });
});

test('localStorage session persistence isolates students and supports reset', () => {
  const storage = createMemoryStorage();
  const s1 = createInitialSession({ fullName: 'Budi Santoso', className: 'X.1' });
  s1.phase = 'quiz';
  s1.currentQuestionIndex = 4;
  s1.answers = { 1: 1, 2: 2 };
  saveSessionToStorage(s1, storage);

  const restored = loadActiveSessionFromStorage(storage);
  assert.ok(restored);
  assert.equal(restored.student.fullName, 'Budi Santoso');
  assert.equal(restored.currentQuestionIndex, 4);
  assert.equal(restored.answers[2], 2);

  // Second student does not overwrite first student's session data
  const s2 = createInitialSession({ fullName: 'Siti Aisyah', className: 'X.2' });
  s2.answers = { 1: 0 };
  saveSessionToStorage(s2, storage);

  const loadedS1 = loadSessionById(s1.sessionId, storage);
  const loadedS2 = loadActiveSessionFromStorage(storage);
  assert.equal(loadedS1?.answers[2], 2);
  assert.equal(loadedS2?.student.fullName, 'Siti Aisyah');
  assert.equal(loadedS2?.answers[2], undefined);

  // Reset active session
  clearSessionFromStorage(s2.sessionId, storage);
  assert.equal(loadActiveSessionFromStorage(storage), null);
});

test('math-to-speech formatting produces natural Indonesian narration without raw LaTeX backslashes', () => {
  const spoken = formatMathForSpeech('$\\rho = \\frac{m}{V}$ dan $27\\ ^\\circ\\text{C}$ serta $0,5\\text{ m}^3/\\text{s}$');
  assert.ok(!spoken.includes('\\'));
  assert.ok(spoken.includes('rho sama dengan massa dibagi volume'));

  const qNarration = buildQuestionNarration(QUESTIONS[10]);
  assert.ok(qNarration.includes('Pilihan A:'));
  assert.ok(qNarration.includes('Pilihan E:'));
  assert.ok(!qNarration.includes('\\frac'));

  const expNarration = buildExplanationNarration(QUESTIONS[24]);
  assert.ok(expNarration.length > 40);
  assert.ok(!expNarration.includes('$$'));
});
