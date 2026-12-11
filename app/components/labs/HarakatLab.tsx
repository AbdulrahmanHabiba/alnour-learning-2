'use client';

import React, { useState } from 'react';
import { speakArabic } from './audioHelper';
import { Volume2 } from 'lucide-react';

export const HarakatLab: React.FC = () => {
  const vowels = [
    { nameAr: 'فتحة (Fatha)', mark: 'بَ', sound: 'Ba', ex: 'كَتَبَ (Kataba)' },
    { nameAr: 'كسرة (Kasra)', mark: 'بِ', sound: 'Bi', ex: 'إِبِلِ (Ibili)' },
    { nameAr: 'ضمة (Damma)', mark: 'بُ', sound: 'Bu', ex: 'كُتُبُ (Kutubu)' },
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4">
      <div className="grid grid-cols-3 gap-3 mb-4">
        {vowels.map((v, idx) => (
          <button
            key={idx}
            onClick={() => {
              setActiveIdx(idx);
              speakArabic(v.mark);
            }}
            className={`p-3 rounded-2xl border-2 text-center transition-all ${
              activeIdx === idx
                ? 'border-[#c2207f] bg-white text-[#c2207f] shadow-md'
                : 'border-purple-200 bg-white text-gray-700 hover:bg-purple-50'
            }`}
          >
            <span className="text-3xl font-black block">{v.mark}</span>
            <span className="text-xs font-bold block mt-1">{v.nameAr}</span>
          </button>
        ))}
      </div>

      <div className="bg-white border-2 border-[#c2207f] rounded-2xl p-4 flex items-center justify-between">
        <div>
          <h4 className="font-extrabold text-lg text-[#2e1a28]">
            صوت الحركة: {vowels[activeIdx].sound}
          </h4>
          <p className="text-xs text-[#7c52aa] font-bold mt-1">
            مثال قرآني: {vowels[activeIdx].ex}
          </p>
        </div>
        <button
          onClick={() => speakArabic(vowels[activeIdx].mark)}
          className="bg-[#c2207f] text-white px-4 py-2 rounded-full font-bold text-xs flex items-center gap-1 shadow"
        >
          <Volume2 className="w-4 h-4" /> استمع
        </button>
      </div>
    </div>
  );
};

export const SukunLab: React.FC = () => {
  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4 text-center">
      <div className="bg-white border-2 border-[#0096cc] rounded-2xl p-4 inline-block max-w-md w-full">
        <span className="text-5xl font-black text-[#0096cc] block mb-2">أَبْ</span>
        <h4 className="font-extrabold text-base text-[#2e1a28]">السكون (Sukun) · Rest Mark</h4>
        <p className="text-xs text-gray-600 mt-1">
          دائرة صغيرة تضع الحرف في حالة سكون وبدون أي حركة! (مثال: أَبْ - Ab)
        </p>
        <button
          onClick={() => speakArabic('أَبْ')}
          className="mt-3 bg-[#0096cc] text-white px-4 py-2 rounded-full font-bold text-xs inline-flex items-center gap-1"
        >
          <Volume2 className="w-4 h-4" /> استمع لنطق السكون
        </button>
      </div>
    </div>
  );
};

export const TanweenLab: React.FC = () => {
  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4">
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-white border-2 border-pink-300 rounded-2xl p-3">
          <span className="text-3xl font-black text-[#c2207f] block">بً</span>
          <span className="text-xs font-bold text-gray-700 block mt-1">تنوين الفتح (Ban)</span>
          <button onClick={() => speakArabic('بً')} className="mt-2 text-[10px] bg-pink-100 text-[#c2207f] px-2 py-0.5 rounded-full font-bold">استمع</button>
        </div>
        <div className="bg-white border-2 border-purple-300 rounded-2xl p-3">
          <span className="text-3xl font-black text-[#7c52aa] block">بٍ</span>
          <span className="text-xs font-bold text-gray-700 block mt-1">تنوين الكسر (Bin)</span>
          <button onClick={() => speakArabic('بٍ')} className="mt-2 text-[10px] bg-purple-100 text-[#7c52aa] px-2 py-0.5 rounded-full font-bold">استمع</button>
        </div>
        <div className="bg-white border-2 border-blue-300 rounded-2xl p-3">
          <span className="text-3xl font-black text-[#0096cc] block">بٌ</span>
          <span className="text-xs font-bold text-gray-700 block mt-1">تنوين الضم (Bun)</span>
          <button onClick={() => speakArabic('بٌ')} className="mt-2 text-[10px] bg-blue-100 text-[#0096cc] px-2 py-0.5 rounded-full font-bold">استمع</button>
        </div>
      </div>
    </div>
  );
};

export const ShaddahLab: React.FC = () => {
  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4 text-center">
      <div className="bg-white border-2 border-[#c2207f] rounded-2xl p-4 inline-block max-w-md w-full">
        <span className="text-4xl font-black text-[#c2207f] block mb-2">رَبَّ = رَبْ + بَ</span>
        <h4 className="font-extrabold text-base text-[#2e1a28]">الشدّة (Shaddah) · Double Letter</h4>
        <p className="text-xs text-gray-600 mt-1">
          الشدة تعني أن الحرف نُطق مرتين: المرة الأولى ساكنة والمرة الثانية متحركة!
        </p>
        <button
          onClick={() => speakArabic('رَبَّ')}
          className="mt-3 bg-[#c2207f] text-white px-4 py-2 rounded-full font-bold text-xs inline-flex items-center gap-1"
        >
          <Volume2 className="w-4 h-4" /> استمع لنطق الشدة (Rabba)
        </button>
      </div>
    </div>
  );
};
