export type NarratorStatus = 'idle' | 'playing' | 'paused';

export interface VoiceSelectionResult {
  voice: SpeechSynthesisVoice | null;
  hasIndonesianVoice: boolean;
  notice: string | null;
}

function splitIntoChunks(text: string, maxLen = 170): string[] {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = '';

  for (const sentence of sentences) {
    if ((current + ' ' + sentence).trim().length <= maxLen) {
      current = (current + ' ' + sentence).trim();
    } else {
      if (current) chunks.push(current);
      if (sentence.length <= maxLen) {
        current = sentence;
      } else {
        const words = sentence.split(/\s+/);
        let sub = '';
        for (const w of words) {
          if ((sub + ' ' + w).trim().length <= maxLen) {
            sub = (sub + ' ' + w).trim();
          } else {
            if (sub) chunks.push(sub);
            sub = w;
          }
        }
        current = sub;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export function selectMrJoVoice(voices: SpeechSynthesisVoice[]): VoiceSelectionResult {
  if (!voices || voices.length === 0) {
    return {
      voice: null,
      hasIndonesianVoice: false,
      notice:
        'Suara Bahasa Indonesia belum terdeteksi di browser ini. Sistem menggunakan suara standar perangkat jika tersedia.',
    };
  }

  const indonesianVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
  if (indonesianVoices.length > 0) {
    const maleHint = /(ardi|andika|male|pria|laki|budi|joko|damayanti\s*-\s*male)/i;
    const preferred =
      indonesianVoices.find((v) => maleHint.test(v.name)) || indonesianVoices[0];
    return {
      voice: preferred,
      hasIndonesianVoice: true,
      notice: null,
    };
  }

  const fallback =
    voices.find((v) => v.lang.toLowerCase().startsWith('ms')) ||
    voices.find((v) => v.default) ||
    voices[0];

  return {
    voice: fallback,
    hasIndonesianVoice: false,
    notice:
      'Suara Bahasa Indonesia tidak tersedia pada perangkat ini. Narator menggunakan suara alternatif yang tersedia.',
  };
}

class MrJoSpeechController {
  private chunks: string[] = [];
  private chunkIndex = 0;
  private status: NarratorStatus = 'idle';
  private activeId: string | null = null;
  private listeners = new Set<() => void>();
  private lastScript = '';
  private lastId = '';

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit() {
    for (const fn of this.listeners) fn();
  }

  isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  getState(): { status: NarratorStatus; activeId: string | null } {
    return { status: this.status, activeId: this.activeId };
  }

  getVoiceInfo(): VoiceSelectionResult {
    if (!this.isSupported()) {
      return {
        voice: null,
        hasIndonesianVoice: false,
        notice: 'Browser ini belum mendukung fitur narator suara (Web Speech API).',
      };
    }
    const voices = window.speechSynthesis.getVoices();
    return selectMrJoVoice(voices);
  }

  play(id: string, script: string) {
    if (!this.isSupported()) return;
    this.stop();
    this.lastId = id;
    this.lastScript = script;
    this.activeId = id;
    this.chunks = splitIntoChunks(script);
    this.chunkIndex = 0;
    this.status = 'playing';
    this.emit();
    this.speakCurrentChunk();
  }

  private speakCurrentChunk() {
    if (!this.isSupported() || this.status !== 'playing') return;
    if (this.chunkIndex >= this.chunks.length) {
      this.status = 'idle';
      this.activeId = null;
      this.emit();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(this.chunks[this.chunkIndex]);
    const { voice } = this.getVoiceInfo();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || 'id-ID';
    } else {
      utterance.lang = 'id-ID';
    }
    utterance.rate = 0.94;
    utterance.pitch = 0.92;

    const currentRunId = this.activeId;
    const currentIdx = this.chunkIndex;

    utterance.onend = () => {
      if (this.status === 'playing' && this.activeId === currentRunId && this.chunkIndex === currentIdx) {
        this.chunkIndex += 1;
        this.speakCurrentChunk();
      }
    };

    utterance.onerror = () => {
      if (this.activeId === currentRunId) {
        this.status = 'idle';
        this.activeId = null;
        this.emit();
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  pause() {
    if (!this.isSupported() || this.status !== 'playing') return;
    window.speechSynthesis.pause();
    this.status = 'paused';
    this.emit();
  }

  resume() {
    if (!this.isSupported() || this.status !== 'paused') return;
    window.speechSynthesis.resume();
    this.status = 'playing';
    this.emit();
  }

  replay() {
    if (this.lastId && this.lastScript) {
      this.play(this.lastId, this.lastScript);
    }
  }

  stop() {
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
    this.chunks = [];
    this.chunkIndex = 0;
    this.status = 'idle';
    this.activeId = null;
    this.emit();
  }
}

export const mrJoNarrator = new MrJoSpeechController();
