
import React from 'react';
import { StickerStyle } from '../types.ts';
import { STYLE_CONFIGS } from '../constants.tsx';

interface StyleSelectorProps {
  selectedStyle: StickerStyle;
  onSelect: (style: StickerStyle) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {(Object.keys(STYLE_CONFIGS) as StickerStyle[]).map((style) => (
        <button
          key={style}
          onClick={() => onSelect(style)}
          className={`flex items-center gap-2 p-3 rounded-xl transition-all duration-200 ${
            selectedStyle === style
              ? 'bg-indigo-600 text-white border-2 border-indigo-400'
              : 'glass hover:bg-white/10 text-gray-400 border border-transparent'
          }`}
        >
          <span className="text-lg">{STYLE_CONFIGS[style].icon}</span>
          <span className="text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis">
            {style}
          </span>
        </button>
      ))}
    </div>
  );
};
