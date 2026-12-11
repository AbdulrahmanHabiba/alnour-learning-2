'use client';

import React from 'react';
import { ARABIC_ALPHABET } from '../../data/curriculumData';
import { speakArabic } from './audioHelper';
import { Volume2, ShieldAlert } from 'lucide-react';

export const HeavyLettersLab: React.FC = () => {
  const heavyLetters = ARABIC_ALPHABET.filter((l) => l.heavy);

  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4">
      <div className="bg-[#fde8e8] border border-[#c53030] rounded-xl p-3 mb-4 flex items-center gap-3">
        <ShieldAlert className="w-6 h-6 text-[#c53030] flex-shrink-0" />
        <div>
          <h4 className="font-extrabold text-sm text-[#c53030]">
            جملة التجميع: (خص ضغط قظ) · Heavy Mouth-Filling Letters
          </h4>
          <p className="text-xs text-gray-700">
            هذه الحروف السبعة تُنطق دائماً بتفخيم وملء الفم بالصوت!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {heavyLetters.map((item) => (
          <div
            key={item.char}
            onClick={() => speakArabic(item.nameAr)}
            className="cursor-pointer bg-white border-2 border-[#c2207f] hover:border-[#7c52aa] rounded-2xl p-3 text-center shadow-sm hover:shadow-md transition-all transform hover:-translate-y-1"
          >
            <span className="text-3xl font-black text-[#c2207f] block">{item.char}</span>
            <span className="text-xs font-extrabold text-[#2e1a28] block mt-1">{item.nameAr}</span>
            <span className="text-[10px] text-gray-500 font-mono block">{item.nameEn}</span>
            <button className="mt-2 text-[10px] bg-[#ebe0f7] text-[#7c52aa] px-2 py-0.5 rounded-full font-bold flex items-center justify-center gap-1 mx-auto">
              <Volume2 className="w-3 h-3" /> استمع
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
