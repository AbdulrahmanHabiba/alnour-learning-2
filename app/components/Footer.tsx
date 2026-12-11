'use client';

import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white border-t-2 border-[#dcc8e0] mt-12 py-8 px-4 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#ebe0f7] text-[#7c52aa] px-4 py-1.5 rounded-full text-xs font-bold border border-[#7c52aa] mb-4">
          <Sparkles className="w-4 h-4 text-[#c2207f]" />
          <span>أكاديمية براعم القرآن والعربية للأطفال الأعاجم</span>
        </div>

        <p className="text-xs md:text-sm text-[#604868] font-medium leading-relaxed max-w-2xl mx-auto mb-4">
          تم إعداد هذا المنهج التفاعلي بأسلوب تربوي مبهج ومزدوج اللغة لتمكين الأطفال غير الناطقين بالعربية من تلاوة كتاب الله وتجويده بإتقان وسهولة.
        </p>

        <p className="text-xs text-gray-400 flex items-center justify-center gap-1 font-mono">
          Made with <Heart className="w-3.5 h-3.5 text-[#c2207f] fill-current" /> for young Quran learners worldwide · Next.js 14 App
        </p>
      </div>
    </footer>
  );
};
