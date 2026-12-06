import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  compact?: boolean;
}

/**
 * Background music player with automatic playback using `/audio/celebration.mp3`.
 * - Attempts to autoplay on load; if blocked by browser autoplay policy,
 *   starts automatically on the visitor's first interaction anywhere on the page.
 */
export const MusicPlayer: React.FC<MusicPlayerProps> = ({ compact = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio('/audio/celebration.mp3');
      audio.loop = true;
      audio.volume = 0.5;
      audio.preload = 'auto';
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const startPlayback = useCallback(async (): Promise<boolean> => {
    if (userPausedRef.current) return false;
    const audio = getAudio();
    try {
      await audio.play();
      setIsPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, [getAudio]);

  useEffect(() => {
    let unlocked = false;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', tryStart);
      window.removeEventListener('touchstart', tryStart);
      window.removeEventListener('click', tryStart);
      window.removeEventListener('keydown', tryStart);
    };

    const tryStart = async () => {
      if (unlocked || userPausedRef.current) return;
      const ok = await startPlayback();
      if (ok) {
        unlocked = true;
        removeUnlockListeners();
      }
    };

    tryStart();

    window.addEventListener('pointerdown', tryStart, { passive: true });
    window.addEventListener('touchstart', tryStart, { passive: true });
    window.addEventListener('click', tryStart, { passive: true });
    window.addEventListener('keydown', tryStart, { passive: true });

    return () => {
      removeUnlockListeners();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [startPlayback]);

  const togglePlay = async () => {
    const audio = getAudio();
    if (isPlaying) {
      userPausedRef.current = true;
      audio.pause();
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
      title={isPlaying ? 'Pause Music' : 'Play Music'}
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
