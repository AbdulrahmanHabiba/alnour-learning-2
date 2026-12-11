'use client';

import React, { useState } from 'react';
import { speakArabic } from './audioHelper';
import { Volume2 } from 'lucide-react';

export const SimilarShapesLab: React.FC = () => {
  const shapePairs = [
    { pair: ['ب', 'ت', 'ث'], descAr: 'نفس القارب: نقطة تحت (ب)، نقطتان فوق (ت)، 3 نقاط (ث)', descEn: 'Same boat: 1 dot under (Baa), 2 dots top (Taa), 3 dots top (Thaa)' },
    { pair: ['ج', 'ح', 'خ'], descAr: 'نفس البطن: نقطة داخل (ج)، بدون نقاط (ح)، نقطة فوق (خ)', descEn: 'Belly shape: Dot inside (Jeem), No dots (Haa), Dot top (Khaa)' },
    { pair: ['د', 'ذ'], descAr: 'دال بدون نقطة، ذال فوقها نقطة واحدة', descEn: 'Daal (no dot), Dhaal (1 dot on top)' },
    { pair: ['ر', 'ز'], descAr: 'راء بدون نقطة، زاي فوقها نقطة واحدة', descEn: 'Raa (no dot), Zay (1 dot on top)' },
    { pair: ['س', 'ش'], descAr: 'سين (3 أسنان)، شين (3 نقاط فوقها)', descEn: 'Seen (3 teeth), Sheen (3 dots on top)' },
    { pair: ['ص', 'ض'], descAr: 'صاد بدون نقطة، ضاد فوقها نقطة', descEn: 'Saad (no dot), Dhaad (1 dot on top)' },
    { pair: ['ط', 'ظ'], descAr: 'طاء بدون نقطة، ظاء فوقها نقطة', descEn: 'Taa (no dot), Dhaa (1 dot on top)' },
    { pair: ['ع', 'غ'], descAr: 'عين بدون نقطة، غين فوقها نقطة', descEn: 'Ain (no dot), Ghain (1 dot on top)' },
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {shapePairs.map((p, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className={`p-3 rounded-xl border-2 font-black text-xl transition-all ${
              activeIdx === idx
                ? 'border-[#c2207f] bg-white text-[#c2207f] shadow-md'
                : 'border-purple-200 bg-white text-[#2e1a28] hover:bg-purple-50'
            }`}
          >
            {p.pair.join(' · ')}
          </button>
        ))}
      </div>

      <div className="bg-white border-2 border-[#c2207f] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-extrabold text-2xl text-[#c2207f] mb-1">
            {shapePairs[activeIdx].pair.join('  vs  ')}
          </h4>
          <p className="font-bold text-sm text-[#2e1a28]">
            {shapePairs[activeIdx].descAr}
          </p>
          <p className="text-xs text-gray-500 en-sub dir-ltr mt-1">
            {shapePairs[activeIdx].descEn}
          </p>
        </div>

        <div className="flex gap-2">
          {shapePairs[activeIdx].pair.map((char) => (
            <button
              key={char}
              onClick={() => speakArabic(char)}
              className="bg-[#ebe0f7] text-[#7c52aa] hover:bg-[#c2207f] hover:text-white border border-[#7c52aa] px-3 py-2 rounded-xl font-bold text-sm flex items-center gap-1 transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              <span>{char}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
