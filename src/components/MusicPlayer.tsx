import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  compact?: boolean;
}

/**
 * Gentle instrumental background music with automatic playback.
 * - Attempts to autoplay on load; if blocked by browser autoplay policy,
 *   starts automatically on the visitor's first interaction anywhere on the page.
 * - Uses `/audio/celebration.mp3` when supplied by the owner.
 * - Falls back to a warm, layered D-major instrumental piano & pad arrangement
 *   when no external audio file is present.
 */
export const MusicPlayer: React.FC<MusicPlayerProps> = ({ compact = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasCustomAudio, setHasCustomAudio] = useState<boolean | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const schedulerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const userPausedRef = useRef(false);

  // Check once if owner-supplied audio file exists
  useEffect(() => {
    let active = true;
    fetch('/audio/celebration.mp3', { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        setHasCustomAudio(res.ok && contentType.startsWith('audio'));
      })
      .catch(() => {
        if (active) setHasCustomAudio(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const playWarmVoice = useCallback(
    (
      ctx: AudioContext,
      freq: number,
      duration: number,
      peakGain: number,
      type: OscillatorType = 'triangle',
      delaySec = 0
    ) => {
      if (ctx.state !== 'running') return;
      const start = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      // Warm low-pass filter to soften harmonics like felt piano / harp
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(peakGain, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + duration + 0.06);
    },
    []
  );

  const stopSynthMusic = useCallback(() => {
    if (schedulerRef.current !== null) {
      window.clearInterval(schedulerRef.current);
      schedulerRef.current = null;
    }
  }, []);

  const startSynthMusic = useCallback(async (): Promise<boolean> => {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return false;

    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if ((ctx.state as string) !== 'running') {
      return false;
    }

    if (schedulerRef.current !== null) return true;

    // Warm D-Major Canon-inspired instrumental progression (bass + melody + harmony)
    const measures: Array<{ bass: number; harmony: number; melody: number[] }> = [
      { bass: 146.83, harmony: 220.0, melody: [587.33, 440.0, 587.33, 659.25] }, // D major
      { bass: 110.0, harmony: 164.81, melody: [554.37, 440.0, 554.37, 659.25] }, // A major
      { bass: 123.47, harmony: 185.0, melody: [493.88, 369.99, 493.88, 587.33] }, // B minor
      { bass: 92.5, harmony: 138.59, melody: [440.0, 369.99, 440.0, 554.37] },   // F# minor
      { bass: 98.0, harmony: 146.83, melody: [392.0, 493.88, 587.33, 493.88] },  // G major
      { bass: 146.83, harmony: 220.0, melody: [369.99, 440.0, 587.33, 440.0] },  // D major
      { bass: 98.0, harmony: 146.83, melody: [392.0, 493.88, 587.33, 659.25] },  // G major
      { bass: 110.0, harmony: 164.81, melody: [554.37, 493.88, 440.0, 329.63] }, // A major
    ];

    const triggerBeat = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
      const step = stepRef.current;
      const measureIdx = Math.floor(step / 4) % measures.length;
      const beatInMeasure = step % 4;
      const current = measures[measureIdx];

      // Play warm bass & harmony pad on beat 0 of each measure
      if (beatInMeasure === 0) {
        playWarmVoice(audioCtxRef.current, current.bass, 2.8, 0.032, 'sine');
        playWarmVoice(audioCtxRef.current, current.harmony, 2.6, 0.02, 'sine', 0.05);
      }

      // Play delicate felt-piano melody note on every beat
      const melodyFreq = current.melody[beatInMeasure];
      playWarmVoice(audioCtxRef.current, melodyFreq, 1.5, 0.028, 'triangle');

      stepRef.current += 1;
    };

    triggerBeat();
    schedulerRef.current = window.setInterval(triggerBeat, 680);
    return true;
  }, [playWarmVoice]);

  const startPlayback = useCallback(async (): Promise<boolean> => {
    if (userPausedRef.current) return false;

    if (hasCustomAudio) {
      if (!audioRef.current) {
        const audio = new Audio('/audio/celebration.mp3');
        audio.loop = true;
        audio.volume = 0.45;
        audioRef.current = audio;
      }
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return true;
      } catch {
        // Fallback or wait for interaction
      }
    }

    const started = await startSynthMusic();
    if (started) {
      setIsPlaying(true);
      return true;
    }
    return false;
  }, [hasCustomAudio, startSynthMusic]);

  // Attempt autoplay once audio availability is known, and unlock on first gesture if blocked
  useEffect(() => {
    if (hasCustomAudio === null) return;

    let unlocked = false;
    const tryStart = async () => {
      if (unlocked || userPausedRef.current) return;
      const ok = await startPlayback();
      if (ok) {
        unlocked = true;
        removeUnlockListeners();
      }
    };

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', tryStart);
      window.removeEventListener('touchstart', tryStart);
      window.removeEventListener('click', tryStart);
      window.removeEventListener('keydown', tryStart);
    };

    tryStart();

    window.addEventListener('pointerdown', tryStart, { passive: true });
    window.addEventListener('touchstart', tryStart, { passive: true });
    window.addEventListener('click', tryStart, { passive: true });
    window.addEventListener('keydown', tryStart, { passive: true });

    return () => {
      removeUnlockListeners();
    };
  }, [hasCustomAudio, startPlayback]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSynthMusic();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopSynthMusic]);

  const togglePlay = async () => {
    if (isPlaying) {
      userPausedRef.current = true;
      if (hasCustomAudio && audioRef.current) {
        audioRef.current.pause();
      } else {
        stopSynthMusic();
      }
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    await startPlayback();
  };

  return (
    <button
      type="button"
      onClick={togglePlay}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      title={isPlaying ? 'Pause Music' : 'Play Gentle Music'}
      className={`inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/60 bg-white text-[#493A2A] transition-all duration-300 hover:border-[#C5A46D] hover:bg-[#FAFAFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] cursor-pointer ${
        compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-xs tracking-[0.14em] uppercase'
      }`}
    >
      {isPlaying ? (
        <Volume2 className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
      ) : (
        <VolumeX className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
      )}
      <span className="font-medium tracking-[0.12em] uppercase">
        {isPlaying ? 'Music On' : 'Music'}
      </span>
    </button>
  );
};
