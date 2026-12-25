import { useCallback, useEffect, useRef, useState } from 'react';

export type SoundName =
  | 'click'
  | 'select'
  | 'ask'
  | 'yes'
  | 'no'
  | 'eliminate'
  | 'win'
  | 'wrong';

const STORAGE_KEY = 'kto-ya-sound-v1';

function readEnabled(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

interface Note {
  freq: number;
  at: number;
  dur: number;
  type?: OscillatorType;
  gain?: number;
  to?: number;
}

const PATTERNS: Record<SoundName, Note[]> = {
  click: [{ freq: 520, to: 430, at: 0, dur: 0.05, gain: 0.035 }],
  select: [
    { freq: 480, at: 0, dur: 0.06, gain: 0.045 },
    { freq: 720, at: 0.05, dur: 0.09, gain: 0.045 },
  ],
  ask: [
    { freq: 330, to: 620, at: 0, dur: 0.13, gain: 0.045 },
    { freq: 620, to: 880, at: 0.1, dur: 0.1, gain: 0.035 },
  ],
  yes: [
    { freq: 523.25, at: 0, dur: 0.11, gain: 0.06 },
    { freq: 659.25, at: 0.09, dur: 0.11, gain: 0.06 },
    { freq: 783.99, at: 0.18, dur: 0.2, gain: 0.07 },
  ],
  no: [
    { freq: 392, at: 0, dur: 0.12, gain: 0.055 },
    { freq: 293.66, at: 0.1, dur: 0.2, gain: 0.06 },
  ],
  eliminate: [
    { freq: 700, to: 190, at: 0, dur: 0.11, type: 'sawtooth', gain: 0.03 },
    { freq: 240, at: 0.08, dur: 0.05, gain: 0.035 },
  ],
  wrong: [
    { freq: 196, to: 155, at: 0, dur: 0.18, type: 'sawtooth', gain: 0.045 },
    { freq: 155, to: 110, at: 0.17, dur: 0.28, type: 'sawtooth', gain: 0.045 },
  ],
  win: [
    { freq: 523.25, at: 0, dur: 0.13, gain: 0.07 },
    { freq: 659.25, at: 0.12, dur: 0.13, gain: 0.07 },
    { freq: 783.99, at: 0.24, dur: 0.13, gain: 0.07 },
    { freq: 1046.5, at: 0.36, dur: 0.42, gain: 0.08 },
    { freq: 523.25, at: 0.36, dur: 0.42, gain: 0.035, type: 'triangle' },
    { freq: 659.25, at: 0.36, dur: 0.42, gain: 0.035, type: 'triangle' },
  ],
};

export function useSound() {
  const [soundOn, setSoundOn] = useState<boolean>(readEnabled);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, soundOn ? 'on' : 'off');
    } catch {
      // localStorage может быть недоступен — звук всё равно работает в рамках сессии.
    }
  }, [soundOn]);

  const play = useCallback(
    (name: SoundName) => {
      if (!soundOn) return;
      try {
        const AudioCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) return;
        if (!ctxRef.current) ctxRef.current = new AudioCtor();
        const ctx = ctxRef.current;
        if (ctx.state === 'suspended') void ctx.resume();

        const now = ctx.currentTime + 0.01;
        for (const note of PATTERNS[name]) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = note.type ?? 'triangle';
          osc.frequency.setValueAtTime(note.freq, now + note.at);
          if (note.to) {
            osc.frequency.exponentialRampToValueAtTime(note.to, now + note.at + note.dur);
          }
          const peak = note.gain ?? 0.05;
          gain.gain.setValueAtTime(0.0001, now + note.at);
          gain.gain.exponentialRampToValueAtTime(peak, now + note.at + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + note.at + note.dur);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + note.at);
          osc.stop(now + note.at + note.dur + 0.03);
        }
      } catch {
        // Звук — необязательное украшение; игра не должна падать из-за него.
      }
    },
    [soundOn],
  );

  const toggleSound = useCallback(() => {
    setSoundOn((value) => {
      const next = !value;
      if (next) {
        // Короткий тик после включения, чтобы было понятно, что звук вернулся.
        window.setTimeout(() => {
          try {
            const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
            if (!Ctor) return;
            if (!ctxRef.current) ctxRef.current = new Ctor();
            const ctx = ctxRef.current;
            void ctx.resume();
            const now = ctx.currentTime + 0.01;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.frequency.setValueAtTime(520, now);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.exponentialRampToValueAtTime(0.04, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.14);
          } catch {
            // ignore
          }
        }, 0);
      }
      return next;
    });
  }, []);

  return { soundOn, toggleSound, play };
}

export type PlaySound = (name: SoundName) => void;
