'use client';

import React, { useState } from 'react';
import { ARABIC_ALPHABET, AlphabetItem } from '../../data/curriculumData';
import { speakArabic } from './audioHelper';
import { Volume2, Search, Filter } from 'lucide-react';

export const AlphabetLab: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filterHeavy, setFilterHeavy] = useState<'all' | 'heavy' | 'light'>('all');
  const [selectedLetter, setSelectedLetter] = useState<AlphabetItem>(ARABIC_ALPHABET[0]);

  const filtered = ARABIC_ALPHABET.filter((item) => {
    const matchSearch =
      item.char.includes(search) ||
      item.nameAr.includes(search) ||
      item.nameEn.toLowerCase().includes(search.toLowerCase());
    if (filterHeavy === 'heavy') return matchSearch && item.heavy;
    if (filterHeavy === 'light') return matchSearch && !item.heavy;
    return matchSearch;
  });

  return (
    <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 my-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
          <input
            type="text"
            placeholder="ابحث عن حرف... Search letter"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-9 pl-4 py-2 rounded-full border border-gray-300 text-xs focus:outline-none focus:border-[#c2207f]"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#7c52aa]" />
          <button
            onClick={() => setFilterHeavy('all')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
              filterHeavy === 'all'
                ? 'bg-[#7c52aa] text-white'
                : 'bg-white text-gray-600 border'
            }`}
          >
            الكل (All)
          </button>
          <button
            onClick={() => setFilterHeavy('heavy')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
              filterHeavy === 'heavy'
                ? 'bg-[#c2207f] text-white'
                : 'bg-white text-gray-600 border'
            }`}
          >
            ثقيل (Heavy)
          </button>
          <button
            onClick={() => setFilterHeavy('light')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
              filterHeavy === 'light'
                ? 'bg-[#0096cc] text-white'
                : 'bg-white text-gray-600 border'
            }`}
          >
            خفيف (Light)
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-4">
        {filtered.map((item) => {
          const isSelected = selectedLetter.char === item.char;
          return (
            <button
              key={item.char}
              onClick={() => {
                setSelectedLetter(item);
                speakArabic(item.nameAr);
              }}
              className={`p-2 rounded-xl border-2 transition-all text-center flex flex-col items-center ${
                isSelected
                  ? 'border-[#c2207f] bg-white shadow-md scale-105'
                  : item.heavy
                  ? 'border-pink-300 bg-pink-50 hover:bg-pink-100'
                  : 'border-purple-200 bg-white hover:bg-purple-50'
              }`}
            >
              <span className="text-2xl font-black text-[#2e1a28]">{item.char}</span>
              <span className="text-[10px] font-bold text-[#7c52aa] mt-1">{item.nameAr}</span>
              <span className="text-[9px] text-gray-500 font-mono">{item.nameEn}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Card Spotlight */}
      <div className="bg-white border-2 border-[#c2207f] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#f080c0]/20 text-[#c2207f] border-2 border-[#c2207f] flex items-center justify-center font-black text-4xl shadow-inner">
            {selectedLetter.char}
          </div>
          <div>
            <h4 className="font-extrabold text-lg text-[#2e1a28] flex items-center gap-2">
              حرف {selectedLetter.nameAr} ({selectedLetter.nameEn})
              {selectedLetter.heavy && (
                <span className="text-xs bg-[#c2207f] text-white px-2 py-0.5 rounded-full font-bold">
                  حرف مفخم (Heavy)
                </span>
              )}
            </h4>
            <p className="text-xs text-[#604868] mt-1">
              💡 {selectedLetter.tipEn}
            </p>
          </div>
        </div>

        <button
          onClick={() => speakArabic(selectedLetter.nameAr)}
          className="flex items-center gap-2 bg-[#c2207f] text-white px-4 py-2 rounded-full font-bold text-xs shadow hover:bg-[#a01867] transition-all"
        >
          <Volume2 className="w-4 h-4" />
          <span>استمع للنطق (Audio)</span>
        </button>
      </div>
    </div>
  );
};
