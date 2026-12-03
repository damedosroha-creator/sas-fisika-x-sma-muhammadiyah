import { PENGUKURAN_QUESTIONS } from './pengukuranQuestions';
import { ENERGI_QUESTIONS } from './energiQuestions';
import type { Question } from '../types/quiz';

export const QUESTIONS: Question[] = [...PENGUKURAN_QUESTIONS, ...ENERGI_QUESTIONS];
