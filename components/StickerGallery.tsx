
import React from 'react';
import { Sticker } from '../types';

interface StickerGalleryProps {
  stickers: Sticker[];
  onDownload: (sticker: Sticker) => void;
  onRemove: (id: string) => void;
}

export const StickerGallery: React.FC<StickerGalleryProps> = ({ stickers, onDownload, onRemove }) => {
  if (stickers.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <i className="fa-solid fa-images text-indigo-400"></i>
        Criações Recentes
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {stickers.map((sticker) => (
          <div 
            key={sticker.id} 
            className="group relative glass p-4 rounded-2xl hover:scale-[1.02] transition-transform duration-300"
          >
            <div className="relative aspect-square rounded-xl overflow-hidden bg-white/5 flex items-center justify-center">
              <img 
                src={sticker.url} 
                alt={sticker.prompt} 
                className="w-full h-full object-contain p-2"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                <button 
                  onClick={() => onDownload(sticker)}
                  className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center hover:bg-indigo-400 transition-colors"
                  title="Baixar"
                >
                  <i className="fa-solid fa-download"></i>
                </button>
                <button 
                  onClick={() => onRemove(sticker.id)}
                  className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-400 transition-colors"
                  title="Remover"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{sticker.style}</p>
              <p className="text-sm text-gray-200 truncate mt-1">{sticker.prompt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
