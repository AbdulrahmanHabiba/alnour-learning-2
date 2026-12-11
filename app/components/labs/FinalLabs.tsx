'use client';

import React, { useState } from 'react';
import { speakArabic } from './audioHelper';
import { Volume2, Sparkles } from 'lucide-react';

export const MaddLab: React.FC = () => {
  const maddLetters = [
    { letter: 'ا', nameAr: 'مد الألف (Alif)', rule: 'يأتي وقبله حرف مفتوح (َ)', ex: 'قَالَ (Qala)' },
    { letter: 'و', nameAr: 'مد الواو (Waw)', rule: 'يأتي وقبله حرف مضموم (ُ)', ex: 'يَقُولُ (Yaqulu)' },
    { letter: 'ي', nameAr: 'مد الياء (Yaa)', rule: 'يأتي وقبله حرف مكسور (ِ)', ex: 'قِيلَ (Qila)' },
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4">
      <div className="grid grid-cols-3 gap-3 mb-4">
        {maddLetters.map((m, idx) => (
          <button
            key={idx}
            onClick={() => {
              setActiveIdx(idx);
              speakArabic(m.ex);
            }}
            className={`p-3 rounded-2xl border-2 text-center transition-all ${
              activeIdx === idx
                ? 'border-[#c2207f] bg-white text-[#c2207f] shadow-md'
                : 'border-purple-200 bg-white text-gray-700 hover:bg-purple-50'
            }`}
          >
            <span className="text-3xl font-black block">{m.letter}</span>
            <span className="text-xs font-bold block mt-1">{m.nameAr}</span>
          </button>
        ))}
      </div>

      <div className="bg-white border-2 border-[#c2207f] rounded-2xl p-4 flex items-center justify-between">
        <div>
          <h4 className="font-extrabold text-base text-[#2e1a28]">
            شرط المد: {maddLetters[activeIdx].rule}
          </h4>
          <p className="text-xs text-[#7c52aa] font-bold mt-1">
            مثال: {maddLetters[activeIdx].ex}
          </p>
        </div>
        <button
          onClick={() => speakArabic(maddLetters[activeIdx].ex)}
          className="bg-[#c2207f] text-white px-4 py-2 rounded-full font-bold text-xs flex items-center gap-1 shadow"
        >
          <Volume2 className="w-4 h-4" /> استمع للمد
        </button>
      </div>
    </div>
  );
};

export const QalqalahLab: React.FC = () => {
  const [bouncing, setBouncing] = useState(false);

  const handleBounce = (word: string) => {
    speakArabic(word);
    setBouncing(true);
    setTimeout(() => setBouncing(false), 500);
  };

  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4 text-center">
      <div className="inline-flex items-center gap-2 bg-[#fde8e8] text-[#c53030] px-3 py-1 rounded-full text-xs font-bold mb-3 border border-[#c53030]">
        <Sparkles className="w-3.5 h-3.5" />
        <span>حروف القلقلة: (قطْبُ جَدٍّ) · The 5 Bouncing Echoing Letters</span>
      </div>

      <div className={`bg-white border-4 border-[#c2207f] rounded-3xl p-6 transition-transform ${bouncing ? 'bounce-now' : ''}`}>
        <span className="text-5xl font-black text-[#c2207f] block mb-2">ق · ط · ب · ج · د</span>
        <h4 className="font-bold text-sm text-gray-700 mb-4">
          اضغط على الكلمات لاستماع نبرة نطق القلقلة (Echoing Bounce Sound):
        </h4>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => handleBounce('أَحَدْ')}
            className="bg-[#ebe0f7] text-[#7c52aa] hover:bg-[#c2207f] hover:text-white border border-[#7c52aa] px-4 py-2 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-sm transition-all"
          >
            <Volume2 className="w-4 h-4" />
            <span>قُلْ هُوَ اللَّهُ أَحَدْ (Ahad)</span>
          </button>

          <button
            onClick={() => handleBounce('الْفَلَقْ')}
            className="bg-[#dff5fd] text-[#0096cc] hover:bg-[#0096cc] hover:text-white border border-[#0096cc] px-4 py-2 rounded-2xl font-bold text-sm flex items-center gap-2 shadow-sm transition-all"
          >
            <Volume2 className="w-4 h-4" />
            <span>قُلْ أَعُوذُ بِرَبِّ الْفَلَقْ (Al-Falaq)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const StoppingHamzaLab: React.FC = () => {
  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Stopping */}
        <div className="bg-white border-2 border-[#7c52aa] rounded-2xl p-4">
          <h4 className="font-extrabold text-sm text-[#7c52aa] mb-2">
            الوقف في أواخر الكلمة (Stopping at Line Ends)
          </h4>
          <p className="text-xs text-gray-700 leading-relaxed mb-3">
            عند الوقف على أي كلمة في نهاية الآية، نُسَكِّن الحرف الأخير ونقف عليه بالسكون (ما عدا تنوين الفتح يتحول إلى مد عوض ا).
          </p>
          <div className="bg-purple-50 p-3 rounded-xl text-center">
            <span className="text-xl font-bold text-[#7c52aa] block">الْعَالَمِينَ ← الْعَالَمِينْ</span>
            <button
              onClick={() => speakArabic('الْعَالَمِينْ')}
              className="mt-2 text-xs bg-[#7c52aa] text-white px-3 py-1 rounded-full font-bold inline-flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" /> استمع للوقف
            </button>
          </div>
        </div>

        {/* Hamza */}
        <div className="bg-white border-2 border-[#c2207f] rounded-2xl p-4">
          <h4 className="font-extrabold text-sm text-[#c2207f] mb-2">
            همزتا الوصل والقطع (Hamzat Al-Wasl vs Al-Qat')
          </h4>
          <p className="text-xs text-gray-700 leading-relaxed mb-3">
            <strong>همزة القطع (أ، إ):</strong> تُنطق دائماً بحزم.
            <br />
            <strong>همزة الوصل (ٱ):</strong> تُنطق فقط في بداية الكلام وتُسقط عند الوصل!
          </p>
          <div className="bg-pink-50 p-3 rounded-xl text-center">
            <span className="text-xl font-bold text-[#c2207f] block">ٱهْدِنَا (Wasl) vs أَرْسَلْنَا (Qat')</span>
            <button
              onClick={() => speakArabic('اهدنا')}
              className="mt-2 text-xs bg-[#c2207f] text-white px-3 py-1 rounded-full font-bold inline-flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" /> استمع لنطق الوصل
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
