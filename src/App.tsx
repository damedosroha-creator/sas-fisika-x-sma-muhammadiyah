import { useEffect, useMemo, useState } from 'react';
import { QUESTIONS } from './data/questions';
import type { QuizSessionState, StudentProfile } from './types/quiz';
import {
  calculateQuizResults,
  clearSessionFromStorage,
  countAnswered,
  createInitialSession,
  loadActiveSessionFromStorage,
  loadSessionById,
  normalizeStudentKey,
  saveSessionToStorage,
} from './utils/quizLogic';
import { mrJoNarrator } from './utils/speechNarrator';
import { LoginView } from './components/LoginView';
import { TopControlBar } from './components/TopControlBar';
import { QuestionWorkspace } from './components/QuestionWorkspace';
import { ResultsView } from './components/ResultsView';
import { TopModal } from './components/TopModal';

function getInitialSession(): QuizSessionState | null {
  if (typeof window === 'undefined') return null;

  const saved = loadActiveSessionFromStorage(window.localStorage);
  if (saved) return saved;

  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    const demo = createInitialSession({
      fullName: 'Siswa Latihan',
      className: 'X.1',
    });
    demo.phase = 'quiz';
    saveSessionToStorage(demo, window.localStorage);
    return demo;
  }

  return null;
}

export default function App() {
  const [session, setSession] = useState<QuizSessionState | null>(() => getInitialSession());
  const [modalVariant, setModalVariant] = useState<'submit' | 'reset' | null>(null);

  // Persist every session update automatically
  useEffect(() => {
    if (session && typeof window !== 'undefined') {
      saveSessionToStorage(session, window.localStorage);
    }
  }, [session]);

  // Stop Mr. Jo audio whenever user switches question or phase
  useEffect(() => {
    mrJoNarrator.stop();
  }, [session?.currentQuestionIndex, session?.phase]);

  const answeredStats = useMemo(
    () => countAnswered(QUESTIONS, session?.answers || {}),
    [session?.answers]
  );

  const results = useMemo(
    () => calculateQuizResults(QUESTIONS, session?.answers || {}),
    [session?.answers]
  );

  const handleLoginSubmit = (student: StudentProfile) => {
    const targetId = normalizeStudentKey(student);
    const existing =
      typeof window !== 'undefined'
        ? loadSessionById(targetId, window.localStorage)
        : null;

    if (existing) {
      setSession({
        ...existing,
        student: {
          fullName: student.fullName.trim(),
          className: student.className.trim(),
        },
        phase: existing.submitted ? 'results' : 'intro',
      });
    } else {
      setSession(createInitialSession(student));
    }
  };

  const handleStartQuiz = () => {
    setSession((prev) => (prev ? { ...prev, phase: 'quiz' } : prev));
  };

  const handleSwitchStudent = () => {
    mrJoNarrator.stop();
    if (session && typeof window !== 'undefined') {
      clearSessionFromStorage(session.sessionId, window.localStorage);
    }
    setSession(null);
  };

  const handleSelectOption = (optionIndex: number) => {
    setSession((prev) => {
      if (!prev || prev.submitted) return prev;
      const currentQ = QUESTIONS[prev.currentQuestionIndex];
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [currentQ.id]: optionIndex,
        },
      };
    });
  };

  const handleNavigateIndex = (nextIndex: number) => {
    const bounded = Math.max(0, Math.min(QUESTIONS.length - 1, nextIndex));
    setSession((prev) => (prev ? { ...prev, currentQuestionIndex: bounded } : prev));
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleConfirmSubmit = () => {
    mrJoNarrator.stop();
    setModalVariant(null);
    setSession((prev) =>
      prev ? { ...prev, submitted: true, phase: 'results' } : prev
    );
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleConfirmReset = () => {
    mrJoNarrator.stop();
    setModalVariant(null);
    if (session && typeof window !== 'undefined') {
      clearSessionFromStorage(session.sessionId, window.localStorage);
    }
    setSession(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!session || session.phase === 'login') {
    return (
      <LoginView
        mode="login"
        onLoginSubmit={handleLoginSubmit}
        onStartQuiz={handleStartQuiz}
        onSwitchStudent={handleSwitchStudent}
      />
    );
  }

  if (session.phase === 'intro') {
    return (
      <LoginView
        mode="intro"
        student={session.student}
        savedAnsweredCount={answeredStats.answered}
        onLoginSubmit={handleLoginSubmit}
        onStartQuiz={handleStartQuiz}
        onSwitchStudent={handleSwitchStudent}
      />
    );
  }

  if (session.phase === 'results' || session.submitted) {
    return (
      <>
        <ResultsView
          student={session.student}
          questions={QUESTIONS}
          answers={session.answers}
          results={results}
          onRequestReset={() => setModalVariant('reset')}
        />
        <TopModal
          open={modalVariant === 'reset'}
          variant="reset"
          onCancel={() => setModalVariant(null)}
          onConfirm={handleConfirmReset}
        />
      </>
    );
  }

  const currentQuestion = QUESTIONS[session.currentQuestionIndex] || QUESTIONS[0];

  return (
    <div className="min-h-screen bg-[#F7FAFA]">
      <TopControlBar
        student={session.student}
        questions={QUESTIONS}
        currentIndex={session.currentQuestionIndex}
        answers={session.answers}
        answeredCount={answeredStats.answered}
        onPrev={() => handleNavigateIndex(session.currentQuestionIndex - 1)}
        onNext={() => handleNavigateIndex(session.currentQuestionIndex + 1)}
        onSelectIndex={handleNavigateIndex}
        onRequestReset={() => setModalVariant('reset')}
        onRequestSubmit={() => setModalVariant('submit')}
      />

      <QuestionWorkspace
        question={currentQuestion}
        selectedOption={session.answers[currentQuestion.id]}
        onSelectOption={handleSelectOption}
      />

      <TopModal
        open={modalVariant !== null}
        variant={modalVariant === 'reset' ? 'reset' : 'submit'}
        answeredCount={answeredStats.answered}
        unansweredCount={answeredStats.unanswered}
        onCancel={() => setModalVariant(null)}
        onConfirm={
          modalVariant === 'reset' ? handleConfirmReset : handleConfirmSubmit
        }
      />
    </div>
  );
}
