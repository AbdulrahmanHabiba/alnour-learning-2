'use client';

import React, { useState } from 'react';
import { speakArabic } from './audioHelper';
import { Volume2 } from 'lucide-react';

export const SimilarSoundsLab: React.FC = () => {
  const soundPairs = [
    { light: 'ت', heavy: 'ط', lightName: 'تاء (ت - خفيف)', heavyName: 'طاء (ط - مفخم ثقيل)', exLight: 'تِين (Tin)', exHeavy: 'طِين (Tin - Clay)' },
    { light: 'ذ', heavy: 'ظ', lightName: 'ذال (ذ - خفيف)', heavyName: 'ظاء (ظ - مفخم ثقيل)', exLight: 'ذَلَّ (Dhalla)', exHeavy: 'ظَلَّ (Zhalla)' },
    { light: 'س', heavy: 'ص', lightName: 'سين (س - خفيف)', heavyName: 'صاد (ص - مفخم ثقيل)', exLight: 'سَيْف (Saif - Sword)', exHeavy: 'صَيْف (Saif - Summer)' },
    { light: 'د', heavy: 'ض', lightName: 'دال (د - خفيف)', heavyName: 'ضاد (ض - مفخم ثقيل)', exLight: 'دَلَّ (Dalla)', exHeavy: 'ضَلَّ (Dhalla)' },
    { light: 'ك', heavy: 'ق', lightName: 'كاف (ك - خفيف)', heavyName: 'قاف (ق - مفخم ثقيل)', exLight: 'كَلْب (Kalb - Dog)', exHeavy: 'قَلْب (Qalb - Heart)' },
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4">
      <div className="flex flex-wrap gap-2 mb-4">
        {soundPairs.map((pair, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className={`px-4 py-2 rounded-xl border-2 font-bold text-sm transition-all ${
              activeIdx === idx
                ? 'border-[#c2207f] bg-white text-[#c2207f] shadow'
                : 'border-purple-200 bg-white text-gray-700 hover:bg-purple-50'
            }`}
          >
            {pair.light} (خفيف) vs {pair.heavy} (مفخم)
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Light */}
        <div className="bg-white border-2 border-[#0096cc] rounded-2xl p-4 text-center">
          <span className="text-4xl font-black text-[#0096cc] block">
            {soundPairs[activeIdx].light}
          </span>
          <span className="text-xs font-bold text-gray-700 block mt-1">
            {soundPairs[activeIdx].lightName}
          </span>
          <div className="mt-3 bg-[#dff5fd] p-2 rounded-xl">
            <span className="text-base font-bold text-[#0096cc] block">
              {soundPairs[activeIdx].exLight}
            </span>
          </div>
          <button
            onClick={() => speakArabic(soundPairs[activeIdx].light)}
            className="mt-3 bg-[#0096cc] text-white px-4 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1"
          >
            <Volume2 className="w-3.5 h-3.5" /> استمع للصوت الخفيف
          </button>
        </div>

        {/* Heavy */}
        <div className="bg-white border-2 border-[#c2207f] rounded-2xl p-4 text-center">
          <span className="text-4xl font-black text-[#c2207f] block">
            {soundPairs[activeIdx].heavy}
          </span>
          <span className="text-xs font-bold text-gray-700 block mt-1">
            {soundPairs[activeIdx].heavyName}
          </span>
          <div className="mt-3 bg-[#f080c0]/20 p-2 rounded-xl">
            <span className="text-base font-bold text-[#c2207f] block">
              {soundPairs[activeIdx].exHeavy}
            </span>
          </div>
          <button
            onClick={() => speakArabic(soundPairs[activeIdx].heavy)}
            className="mt-3 bg-[#c2207f] text-white px-4 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1"
          >
            <Volume2 className="w-3.5 h-3.5" /> استمع للصوت المفخم
          </button>
        </div>
      </div>
    </div>
  );
};
