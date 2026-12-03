import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  compact?: boolean;
}

/**
 * Optional gentle instrumental background music toggle.
 * - Never autoplays without visitor interaction.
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

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (schedulerRef.current) {
        window.clearInterval(schedulerRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playGentleNote = (ctx: AudioContext, freq: number, duration = 2.4) => {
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
  };

  const startSynthMusic = () => {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    // Serene C-major / A-minor hymn-like arpeggio frequencies (Hz)
    const progression = [
      261.63, 329.63, 392.0, 523.25, // C4 E4 G4 C5
      220.0, 261.63, 329.63, 440.0,  // A3 C4 E4 A4
      174.61, 261.63, 349.23, 440.0, // F3 C4 F4 A4
      196.0, 293.66, 392.0, 493.88,  // G3 D4 G4 B4
    ];

    const triggerNext = () => {
      if (!audioCtxRef.current) return;
      const freq = progression[stepRef.current % progression.length];
      playGentleNote(audioCtxRef.current, freq);
      stepRef.current += 1;
    };

    triggerNext();
    schedulerRef.current = window.setInterval(triggerNext, 950);
  };

  const stopSynthMusic = () => {
    if (schedulerRef.current) {
      window.clearInterval(schedulerRef.current);
      schedulerRef.current = null;
    }
  };

  const togglePlay = async () => {
    if (isPlaying) {
      if (hasCustomAudio && audioRef.current) {
        audioRef.current.pause();
      } else {
        stopSynthMusic();
      }
      setIsPlaying(false);
      return;
    }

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
        return;
      } catch {
        // Fallback to gentle instrumental synth if file playback fails
      }
    }

    startSynthMusic();
    setIsPlaying(true);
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
