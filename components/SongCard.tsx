
import React from 'react';
import { SongProduct } from '../types';

interface SongCardProps {
  product: SongProduct;
  isPlaying?: boolean;
  isAnyPlaying?: boolean;
  progress?: number; // Not used for circle anymore, but kept for interface consistency
  onPlay?: (id: string) => void;
  onOrder?: (product: SongProduct) => void;
}

const SongCard: React.FC<SongCardProps> = ({ product, isPlaying, isAnyPlaying, onPlay, onOrder }) => {
  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.order-btn')) return;
    onPlay?.(product.id);
  };

  // Active state visual logic
  const activeClasses = isPlaying 
    ? 'z-30 scale-[1.05] shadow-[0_40px_80px_-15px_rgba(197,160,101,0.5)] border-gold ring-4 ring-gold/10' 
    : 'z-10 shadow-sm border-gray-100 hover:shadow-xl hover:border-gray-200';

  return (
    <div 
      onClick={handleCardClick}
      className={`group flex flex-col bg-white rounded-[2.5rem] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] border-2 cursor-pointer active:scale-95 ${activeClasses}`}
    >
      <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden bg-gray-100">
        {/* Subtle radial glow overlay for playing item */}
        {isPlaying && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,101,0.25)_0%,transparent_75%)] z-10 animate-pulse duration-[2000ms]"></div>
        )}
        
        <img 
          alt={product.title} 
          className={`w-full h-full object-cover transition-transform duration-1000 ${isPlaying ? 'scale-110' : 'group-hover:scale-110'}`} 
          src={product.image} 
          loading="lazy"
        />
        
        {/* Scrim overlay */}
        <div className={`absolute inset-0 transition-opacity duration-700 ${isPlaying ? 'bg-black/15' : 'bg-black/5 group-hover:bg-black/25'}`}></div>
        
        {/* Play Icon Container with Enhanced Heartbeat Effect */}
        <div className={`absolute inset-0 m-auto size-24 flex items-center justify-center transition-all duration-500 z-20 ${isPlaying ? 'scale-110' : 'group-hover:scale-105'}`}>
          
          {/* Multi-layered Smooth Heartbeat (Echo) Animation */}
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {/* Outer wave */}
              <div className="absolute size-24 rounded-full bg-gold/30 animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
              {/* Middle wave */}
              <div className="absolute size-20 rounded-full bg-gold/40 animate-[ping_1.8s_linear_infinite]"></div>
              {/* Inner subtle pulse */}
              <div className="absolute size-16 rounded-full bg-gold animate-pulse opacity-20 scale-150"></div>
            </div>
          )}

          {/* Central Play Button */}
          <div className={`size-16 rounded-full flex items-center justify-center text-white transition-all shadow-2xl relative overflow-hidden z-30 ${isPlaying ? 'bg-gold ring-4 ring-white' : 'bg-white/40 backdrop-blur-md border border-white/40'}`}>
            <span className={`material-symbols-outlined text-4xl relative z-10 drop-shadow-md ${!isPlaying ? 'ml-1' : ''}`}>
              {isPlaying ? 'graphic_eq' : 'play_arrow'}
            </span>
          </div>
        </div>

        {product.isBestseller && (
          <div className="absolute top-5 left-5 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black text-primary uppercase tracking-widest shadow-xl z-20">
            Favori
          </div>
        )}
      </div>
      
      <div className="p-7 flex flex-col flex-1 relative">
        {/* Tiny active light indicator */}
        {isPlaying && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold px-4 py-1 rounded-full flex items-center gap-2 shadow-lg shadow-gold/40 border-2 border-white z-20">
            <span className="size-2 bg-white rounded-full animate-pulse"></span>
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Şu An Dinleniyor</span>
          </div>
        )}

        <div className="flex items-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <span 
              key={i} 
              className={`material-symbols-outlined text-accent-gold text-[18px] ${i < Math.floor(product.rating) ? 'fill-1' : ''}`}
            >
              star
            </span>
          ))}
          <span className="text-xs text-gray-400 ml-2 font-bold tracking-tighter">({product.reviews} Yorum)</span>
        </div>
        
        <h3 className="text-2xl font-black text-primary mb-2 leading-none tracking-tight">{product.title}</h3>
        <p className="text-sm text-gray-500 mb-8 line-clamp-2 leading-relaxed font-medium">{product.description}</p>
        
        <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-0.5">Başlangıç</span>
            <span className={`text-2xl font-black transition-colors duration-500 ${isPlaying ? 'text-gold' : 'text-primary'}`}>
              {product.price} ₺
            </span>
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onOrder?.(product);
            }}
            className={`order-btn h-12 px-7 rounded-2xl text-sm font-black transition-all active:scale-90 shadow-xl shadow-black/5 ${isPlaying ? 'bg-gold text-white' : 'bg-primary text-white hover:bg-gold'}`}
          >
            Sipariş Ver
          </button>
        </div>
      </div>
    </div>
  );
};

export default SongCard;
