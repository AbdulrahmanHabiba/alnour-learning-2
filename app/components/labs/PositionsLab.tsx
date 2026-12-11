'use client';

import React, { useState } from 'react';
import { ARABIC_ALPHABET } from '../../data/curriculumData';
import { speakArabic } from './audioHelper';
import { Volume2 } from 'lucide-react';

export const PositionsLab: React.FC = () => {
  const [selectedChar, setSelectedChar] = useState('ب');

  // Generate mockup positions for active char
  const getPositions = (c: string) => {
    return {
      isolated: c,
      initial: `${c}ـ`,
      medial: `ـ${c}ـ`,
      final: `ـ${c}`,
    };
  };

  const pos = getPositions(selectedChar);

  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4">
      <div className="flex flex-wrap gap-1.5 mb-4 max-h-32 overflow-y-auto p-1 bg-white rounded-xl border">
        {ARABIC_ALPHABET.map((item) => (
          <button
            key={item.char}
            onClick={() => {
              setSelectedChar(item.char);
              speakArabic(item.nameAr);
            }}
            className={`w-8 h-8 rounded-lg font-bold text-sm transition-all ${
              selectedChar === item.char
                ? 'bg-[#c2207f] text-white shadow'
                : 'bg-gray-50 text-gray-700 hover:bg-pink-50'
            }`}
          >
            {item.char}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white border-2 border-[#7c52aa] rounded-2xl p-3 text-center">
          <span className="text-xs font-bold text-[#7c52aa] block mb-1">منفصل (Isolated)</span>
          <span className="text-3xl font-black text-[#2e1a28] block">{pos.isolated}</span>
        </div>
        <div className="bg-white border-2 border-[#c2207f] rounded-2xl p-3 text-center">
          <span className="text-xs font-bold text-[#c2207f] block mb-1">بداية (Initial)</span>
          <span className="text-3xl font-black text-[#c2207f] block">{pos.initial}</span>
        </div>
        <div className="bg-white border-2 border-[#0096cc] rounded-2xl p-3 text-center">
          <span className="text-xs font-bold text-[#0096cc] block mb-1">وسط (Medial)</span>
          <span className="text-3xl font-black text-[#0096cc] block">{pos.medial}</span>
        </div>
        <div className="bg-white border-2 border-[#15803d] rounded-2xl p-3 text-center">
          <span className="text-xs font-bold text-[#15803d] block mb-1">نهاية (Final)</span>
          <span className="text-3xl font-black text-[#15803d] block">{pos.final}</span>
        </div>
      </div>
    </div>
  );
};
