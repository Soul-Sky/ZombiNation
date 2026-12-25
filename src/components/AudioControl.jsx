import { useEffect, useRef, useState } from 'react';

export default function AudioControl() {
  const audioRef = useRef(null);
  const dockRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(35);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    if (!panelOpen) return undefined;
    const closeOnOutside = (event) => { if (!dockRef.current?.contains(event.target)) setPanelOpen(false); };
    const closeOnEscape = (event) => { if (event.key === 'Escape') setPanelOpen(false); };
    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => { document.removeEventListener('pointerdown', closeOnOutside); document.removeEventListener('keydown', closeOnEscape); };
  }, [panelOpen]);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = volume / 100;
    audio.muted = false;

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
      }
      return;
    }

    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const changeVolume = async (event) => {
    const nextVolume = Number(event.currentTarget.value);
    const audio = audioRef.current;
    setVolume(nextVolume);
    audio.volume = nextVolume / 100;
    if (nextVolume === 0) {
      audio.muted = true;
      setIsMuted(true);
      return;
    }

    audio.muted = false;
    setIsMuted(false);
    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/audio/zombi-nation.mp3" autoPlay loop preload="auto" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} />
      <div className={`audio-dock${panelOpen ? ' is-open' : ''}`} ref={dockRef} aria-label="Controlli musica">
        {panelOpen && <div className="audio-popover" id="audio-controls">
          <div className="audio-popover-head"><span>VOLUME MUSICA</span><b>{volume}%</b></div>
          <input type="range" min="0" max="100" step="1" value={volume} onChange={changeVolume} aria-label="Volume musica" aria-valuetext={`${volume}%`} />
          <button className="audio-mute-action" type="button" onClick={toggleAudio}>{!isPlaying ? 'AVVIA MUSICA' : isMuted ? 'RIATTIVA AUDIO' : 'DISATTIVA AUDIO'}</button>
        </div>}
        <button
          className={`audio-toggle${isPlaying && !isMuted ? ' is-playing' : ''}`}
          type="button"
          onClick={() => setPanelOpen((open) => !open)}
          aria-label={`Controlli audio. Musica ${!isPlaying ? 'ferma' : isMuted ? 'muta' : 'attiva'}`}
          aria-expanded={panelOpen}
          aria-controls="audio-controls"
          title="Controlli audio"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M4 10v4h3l5 4V6l-5 4H4Z" />
            {isPlaying && !isMuted ? <><path d="M16 9a5 5 0 0 1 0 6" /><path d="M18.5 6.5a8.5 8.5 0 0 1 0 11" /></> : <path d="m16 9 5 6m0-6-5 6" />}
          </svg>
        </button>
      </div>
    </>
  );
}
