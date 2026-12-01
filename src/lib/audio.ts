export type SpeechLang = "ja-JP" | "id-ID";

interface SpeakOptions {
  rate?: number;
  lang?: SpeechLang;
  audioUrl?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

let activeAudioEl: HTMLAudioElement | null = null;

export function stopAllAudio(): void {
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl.currentTime = 0;
    activeAudioEl = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

/**
 * Abstraction layer for curriculum audio.
 * Uses pre-generated audio URL or /api/tts MP3 stream first, falling back to Web Speech API.
 */
export function speakText(text: string, options: SpeakOptions = {}): boolean {
  if (typeof window === "undefined") return false;
  const { rate = 1.0, lang = "ja-JP", audioUrl, onStart, onEnd } = options;

  stopAllAudio();

  const resolvedUrl =
    audioUrl ?? `/api/tts?text=${encodeURIComponent(text)}&lang=${encodeURIComponent(lang)}`;

  try {
    const audio = new Audio(resolvedUrl);
    audio.playbackRate = rate;
    activeAudioEl = audio;
    audio.onplay = () => onStart?.();
    audio.onended = () => {
      activeAudioEl = null;
      onEnd?.();
    };
    audio.onerror = () => {
      activeAudioEl = null;
      speakWithWebSpeech(text, lang, rate, onStart, onEnd);
    };
    void audio.play().catch(() => {
      activeAudioEl = null;
      speakWithWebSpeech(text, lang, rate, onStart, onEnd);
    });
    return true;
  } catch {
    return speakWithWebSpeech(text, lang, rate, onStart, onEnd);
  }
}

function speakWithWebSpeech(
  text: string,
  lang: SpeechLang,
  rate: number,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return false;
  }

  const synth = window.speechSynthesis;
  const wasActive = synth.speaking || synth.pending;
  if (wasActive) {
    synth.cancel();
  }

  const runSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;

    const voices = synth.getVoices();
    const preferredVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase())
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    synth.resume();
    synth.speak(utterance);
  };

  if (wasActive) {
    window.setTimeout(runSpeak, 60);
  } else {
    runSpeak();
  }
  return true;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

interface RecognitionResultPayload {
  transcript: string;
}

export function startJapaneseVoiceRecognition(
  onResult: (payload: RecognitionResultPayload) => void,
  onError: (message: string) => void,
  onEnd?: () => void
): () => void {
  if (typeof window === "undefined") {
    onError("Lingkungan browser tidak mendukung rekaman suara.");
    return () => {};
  }

  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  };
  const Recognition = w.SpeechRecognition ?? w.webkitSpeechRecognition;

  if (!Recognition) {
    onError("Browser ini belum mendukung pengenalan suara. Gunakan Mode Sunyi.");
    return () => {};
  }

  const recognition = new Recognition();
  recognition.lang = "ja-JP";
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  recognition.onresult = (event) => {
    const first = event.results?.[0]?.[0];
    if (first?.transcript) {
      onResult({ transcript: first.transcript });
    } else {
      onError("Suara belum tertangkap jelas. Coba ucapkan sekali lagi.");
    }
  };

  recognition.onerror = () => {
    onError("Mikrofon tidak menangkap suara atau izin ditolak.");
  };

  recognition.onend = () => {
    onEnd?.();
  };

  recognition.start();
  return () => {
    try {
      recognition.stop();
    } catch {
      // ignore
    }
  };
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results?: ArrayLike<ArrayLike<{ transcript?: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[。、！？\s.,!?ー\-~～]/g, "");
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

/**
 * Fuzzy matcher for both Voice Setoran and Silent Recall inputs.
 */
export function evaluateRecallMatch(input: string, acceptedAlternatives: string[]): {
  matched: boolean;
  similarity: number;
} {
  const cleanInput = normalizeText(input);
  if (!cleanInput) return { matched: false, similarity: 0 };

  let best = 0;
  for (const candidate of acceptedAlternatives) {
    const cleanTarget = normalizeText(candidate);
    if (!cleanTarget) continue;
    if (cleanInput === cleanTarget || cleanInput.includes(cleanTarget)) {
      return { matched: true, similarity: 1 };
    }
    const maxLen = Math.max(cleanInput.length, cleanTarget.length);
    const dist = levenshtein(cleanInput, cleanTarget);
    const score = Math.max(0, 1 - dist / maxLen);
    if (score > best) best = score;
  }

  return {
    matched: best >= 0.7,
    similarity: Number(best.toFixed(2)),
  };
}
