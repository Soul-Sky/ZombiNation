import { useEffect, useRef, useState } from 'react';

const PREFERENCE_KEY = 'zombi-nation-audio-muted';

export default function AudioControl() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    let rememberedMute = false;
    try {
      rememberedMute = window.localStorage.getItem(PREFERENCE_KEY) === 'true';
    } catch {
      // Audio control still works when storage is disabled.
    }

    if (rememberedMute) {
      audio.muted = true;
      setIsMuted(true);
      return undefined;
    }

    const startPlayback = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Browsers that block autoplay can start playback on the first button press.
      }
    };
    startPlayback();

    return () => audio.pause();
  }, []);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (audio.paused) {
      audio.muted = false;
      try {
        await audio.play();
        setIsPlaying(true);
        setIsMuted(false);
      } catch {
        setIsPlaying(false);
        return;
      }
      try {
        window.localStorage.setItem(PREFERENCE_KEY, 'false');
      } catch {
        // Keep playback working when storage is disabled.
      }
      return;
    }

    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
    try {
      window.localStorage.setItem(PREFERENCE_KEY, String(nextMuted));
    } catch {
      // Keep the in-page toggle functional without storage.
    }
  };

  const label = !isPlaying ? 'Attiva la musica' : isMuted ? 'Riattiva la musica' : 'Silenzia la musica';

  return (
    <>
      <audio ref={audioRef} src="/audio/zombi-nation.mp3" loop preload="auto" />
      <button
        className={`audio-toggle${isPlaying && !isMuted ? ' is-playing' : ''}`}
        type="button"
        onClick={toggleAudio}
        aria-label={label}
        aria-pressed={isPlaying && !isMuted}
        title={label}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M4 10v4h3l5 4V6l-5 4H4Z" />
          {isPlaying && !isMuted ? <><path d="M16 9a5 5 0 0 1 0 6" /><path d="M18.5 6.5a8.5 8.5 0 0 1 0 11" /></> : <path d="m16 9 5 6m0-6-5 6" />}
        </svg>
        <span>{!isPlaying ? 'ATTIVA MUSICA' : isMuted ? 'AUDIO MUTO' : 'MUSICA ON'}</span>
      </button>
    </>
  );
}
