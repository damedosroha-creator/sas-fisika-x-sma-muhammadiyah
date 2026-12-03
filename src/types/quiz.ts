export type TopicGroup = 'pengukuran' | 'energi_terbarukan';

export type CognitiveLevel = 'C2' | 'C3' | 'C4' | 'C5';

export type VisualType =
  | 'tools_comparison'
  | 'vernier_cylinder'
  | 'vernier_pipe_inner'
  | 'micrometer_wire'
  | 'accuracy_precision_targets'
  | 'digital_scale_zero_error'
  | 'stopwatch_errors'
  | 'pendulum_stopwatch'
  | 'meniscus_parallax'
  | 'ruler_parallax'
  | 'density_balance_cylinder'
  | 'density_stone_cylinder'
  | 'circuit_meters'
  | 'thermometer_usage'
  | 'besaran_turbin_diagram'
  | 'konversi_balok_usaha'
  | 'pendulum_variables'
  | 'friction_experiment_flaw'
  | 'plts_block_diagram'
  | 'pltb_power_curve'
  | 'geo_four_regions'
  | 'pltp_steam_cycle'
  | 'biogas_anaerobic'
  | 'plta_energy_chain'
  | 'plta_head_debit'
  | 'plta_season_comparison'
  | 'plts_factors_comparison'
  | 'solar_water_heater_section'
  | 'renewable_carbon_chart'
  | 'school_energy_audit';

export interface StimulusTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface QuestionStimulus {
  text: string;
  visualType?: VisualType;
  imagePath?: string;
  imageAlt?: string;
  imageCaption?: string;
  table?: StimulusTable;
}

export interface QuestionExplanation {
  kunciJawaban: string;
  landasanTeori: string;
  diketahui: string[];
  ditanyakan: string;
  rumus: {
    latex: string;
    keterangan: string[];
  };
  penyelesaian: string[];
  analisisKonseptual: string;
  highlights: string[];
}

export interface Question {
  id: number;
  topic: TopicGroup;
  subtopic: string;
  cognitiveLevel: CognitiveLevel;
  stimulus: QuestionStimulus;
  prompt: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: QuestionExplanation;
  mrJoQuestionScript: string;
  mrJoExplanationScript: string;
}

export interface StudentProfile {
  fullName: string;
  className: string;
}

export type AppPhase = 'login' | 'intro' | 'quiz' | 'results';

export interface QuizSessionState {
  sessionId: string;
  student: StudentProfile;
  phase: AppPhase;
  currentQuestionIndex: number;
  answers: Record<number, number>; // questionId (1..30) -> option index (0..4)
  submitted: boolean;
  updatedAt: number;
}

export interface QuizResults {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  score: number;
  percentage: number;
  correctNumbers: number[];
  wrongNumbers: number[];
  unansweredNumbers: number[];
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
