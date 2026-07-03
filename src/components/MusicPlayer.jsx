import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';
import './MusicPlayer.css';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const audioRef = useRef(null);

  // A royalty-free ambient/romantic placeholder track
  const audioUrl = "https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3";

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="music-player-wrapper animate-fade-in">
      <audio 
        ref={audioRef} 
        src={audioUrl} 
        loop 
        onCanPlayThrough={() => setIsLoaded(true)}
      />
      
      <div className="music-player glass-panel">
        <div className="music-info">
          <Music className={`music-icon ${isPlaying ? 'spinning' : ''}`} size={20} />
          <span className="song-title text-secondary">Our Song</span>
        </div>
        
        <div className="music-controls">
          <button className="icon-btn" onClick={togglePlay} disabled={!isLoaded}>
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          
          <button className="icon-btn" onClick={toggleMute}>
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
