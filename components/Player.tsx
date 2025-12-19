
import React, { useState, useRef, useEffect } from 'react';

interface PlayerProps {
  onStart?: () => void;
}

const Player: React.FC<PlayerProps> = ({ onStart }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const sampleUrl = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3";

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const setAudioData = () => {
      setDuration(audio.duration);
    };

    const setAudioTime = () => {
      setCurrentTime(audio.currentTime);
    };

    audio.addEventListener('loadedmetadata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      audio.removeEventListener('loadedmetadata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

  // Aesthetic bar heights for the waveform
  const barHeights = [20, 30, 25, 35, 45, 30, 50, 60, 45, 75, 55, 65, 50, 40, 35, 45, 55, 80, 60, 70, 50, 40, 35, 30, 25, 20, 15, 12, 10, 8];

  const renderBars = (isActive: boolean) => (
    <div 
      className={`absolute inset-0 flex items-center justify-between h-full pointer-events-none select-none px-6 ${isActive ? 'z-10' : 'z-0'}`}
      style={isActive ? { clipPath: `inset(0 ${100 - progressPercentage}% 0 0)` } : {}}
    >
      {barHeights.map((height, i) => (
        <div 
          key={i} 
          className={`w-[7px] rounded-full transition-all duration-700 ${isActive ? 'bg-gold shadow-[0_0_15px_rgba(197,160,101,0.4)]' : 'bg-[#E5DCCB]'}`} 
          style={{ height: `${height}%` }}
        ></div>
      ))}
    </div>
  );

  return (
    <section className="w-full px-4 md:px-6 py-24 md:py-32 bg-[#F5F1EB] overflow-hidden">
      <audio ref={audioRef} src={sampleUrl} preload="metadata" />
      
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold font-black uppercase tracking-[0.4em] text-[10px] md:text-[11px] mb-4">ÖNE ÇIKAN MELODİ</p>
          <h3 className="text-5xl md:text-7xl font-black text-[#1a1a1a] tracking-tighter leading-[0.9] mb-4">Melodinin Büyüsünü Dinleyin</h3>
        </div>

        {/* Unified Player Card */}
        <div className="bg-white rounded-[3.5rem] p-5 md:p-6 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.08)] relative overflow-hidden border border-white">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-10">
            
            {/* Left: Album Cover */}
            <div 
              className="relative shrink-0 w-full md:w-56 aspect-square overflow-hidden rounded-[2.5rem] shadow-xl group/art cursor-pointer" 
              onClick={togglePlay}
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtHKkMxnJSYvA-Q6d4z0byvwUXvd3jgpe_MdiYt1V3CNWRfbYy4k8H4PaXyLpXU9_b29r4kT86imNIQO1QMEbFTtonPA-6tPH0Lhh8io85dCcsD-Fa1xH7DPH505kd4-R7rGtzza1gfLTINtojyDI5bVRPk76QB5D3GwW7ct346UwQ2g1PNvg4glyH-UdkMAnJB1vz_jgtbEHGjHrFTaqBl57wuebuEDzGNed7g0AMjwTxespaVZBzGFei3BMyFxrCY9TnPyQ8eio" 
                alt="Sarah ve Tom'un Düğünü"
                className={`w-full h-full object-cover transition-transform duration-[3000ms] ${isPlaying ? 'scale-110' : 'scale-100'}`}
              />
              <div className="absolute inset-0 bg-black/15 flex items-center justify-center transition-opacity group-hover/art:bg-black/30">
                <div className="size-14 rounded-full bg-white/30 backdrop-blur-xl flex items-center justify-center border border-white/40 text-white transform transition-all group-hover/art:scale-110 shadow-2xl">
                  <span className="material-symbols-outlined text-4xl leading-none">
                    {isPlaying ? 'pause' : 'play_arrow'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Content & Controls */}
            <div className="flex-1 w-full flex flex-col py-4 md:pr-4">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-3xl md:text-4xl font-black text-[#1a1a1a] mb-1 tracking-tight">Sarah ve Tom'un Düğünü</h4>
                  <p className="text-base font-bold text-gray-400">Akustik Balad • Piyano ve Keman</p>
                </div>
                <button 
                  onClick={togglePlay} 
                  className={`size-14 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl active:scale-90 ${isPlaying ? 'bg-primary text-white scale-105' : 'bg-primary text-white hover:bg-gold'}`}
                >
                  <span className="material-symbols-outlined text-3xl">
                    {isPlaying ? 'graphic_eq' : 'play_arrow'}
                  </span>
                </button>
              </div>
              
              {/* Waveform Visualization Container */}
              <div className="relative h-24 mb-6 group/timeline flex items-center">
                <div className="relative h-20 w-full bg-[#FAF7F2] rounded-3xl overflow-hidden border border-gray-50/50">
                  {renderBars(false)}
                  {renderBars(true)}

                  {/* Aesthetic Seek Line with Pulse */}
                  <div 
                    className="absolute top-0 bottom-0 w-[2.5px] bg-gold z-20 pointer-events-none transition-all duration-100"
                    style={{ left: `${progressPercentage}%` }}
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 size-2.5 flex items-center justify-center">
                      <div className="size-2.5 bg-gold rounded-full border-2 border-white shadow-lg relative">
                        {isPlaying && (
                          <div className="absolute inset-0 size-full bg-gold rounded-full animate-ping opacity-75"></div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <input 
                  type="range"
                  min="0"
                  max={duration || 0}
                  step="0.1"
                  value={currentTime}
                  onChange={handleSeek}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
                />
              </div>

              {/* Player Metadata Footer */}
              <div className="flex items-center justify-between text-[11px] font-black tracking-[0.2em] text-gray-400 uppercase">
                <span className="w-12">{formatTime(currentTime)}</span>
                <span className="text-gray-300 font-bold tracking-[0.4em] flex items-center gap-2">
                  <span className="size-1 bg-gold/50 rounded-full"></span>
                  ÖRNEK MELODİ
                  <span className="size-1 bg-gold/50 rounded-full"></span>
                </span>
                <span className="w-12 text-right">{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global CTA Button */}
        <div className="mt-20 flex justify-center">
          <button 
            onClick={onStart}
            className="h-16 md:h-20 px-10 md:px-14 bg-primary hover:bg-gold text-white rounded-[2rem] font-black text-lg md:text-xl shadow-[0_30px_60px_-10px_rgba(0,0,0,0.25)] transition-all active:scale-95 flex items-center gap-6 group"
          >
            Kendi Melodinizi Başlatın
            <div className="size-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-all">
              <span className="material-symbols-outlined font-black transition-transform group-hover:translate-x-1">arrow_forward</span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Player;
