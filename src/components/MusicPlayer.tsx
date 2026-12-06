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
 * - Falls back to a serene Web Audio API harp-like instrumental progression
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

  const playGentleNote = useCallback((ctx: AudioContext, freq: number, duration = 2.4) => {
    if (ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }, []);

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

    const progression = [
      261.63, 329.63, 392.0, 523.25, // C4 E4 G4 C5
      220.0, 261.63, 329.63, 440.0,  // A3 C4 E4 A4
      174.61, 261.63, 349.23, 440.0, // F3 C4 F4 A4
      196.0, 293.66, 392.0, 493.88,  // G3 D4 G4 B4
    ];

    const triggerNext = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
      const freq = progression[stepRef.current % progression.length];
      playGentleNote(audioCtxRef.current, freq);
      stepRef.current += 1;
    };

    triggerNext();
    schedulerRef.current = window.setInterval(triggerNext, 950);
    return true;
  }, [playGentleNote]);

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
