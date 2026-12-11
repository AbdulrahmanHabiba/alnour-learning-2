'use client';

import React from 'react';
import { Sparkles, Compass, Play } from 'lucide-react';

interface HeroProps {
  onStartFirstLesson: () => void;
  onExploreToc: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartFirstLesson, onExploreToc }) => {
  return (
    <section className="bg-white border-4 border-[#dcc8e0] rounded-3xl p-6 md:p-10 shadow-lg relative overflow-hidden my-4">
      <div className="relative z-10 max-w-3xl">
        <div className="inline-flex items-center gap-2 bg-[#ebe0f7] text-[#7c52aa] px-4 py-1.5 rounded-full text-xs font-bold border border-[#7c52aa] mb-4">
          <Sparkles className="w-4 h-4 text-[#c2207f]" />
          <span>منهج تفاعلي مزدوج اللغة للأطفال · Bilingual Quran & Arabic</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-[#2e1a28] leading-tight mb-4">
          رحلة <em className="text-[#c2207f] not-italic">براعم القرآن</em> في الحروف والتجويد
        </h1>

        <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
          دليل مصور ومبهج لتعليم القراءة العربية الصحيحة وأحكام التجويد للأطفال غير الناطقين بالعربية بأمثلة حية من جزء عم واختبار تفاعلي بعد كل درس.
          <span className="en-sub block mt-2 text-gray-500 text-xs md:text-sm font-normal dir-ltr">
            A joyful bilingual journey for non-Arabic speaking kids: master Arabic letters, vowel marks, and core Tajweed rules with Juz 'Amma examples & instant quizzes.
          </span>
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={onExploreToc}
            className="flex items-center gap-2 bg-[#c2207f] hover:bg-[#a01867] text-white px-6 py-3 rounded-full font-bold text-sm shadow-md transition-transform hover:-translate-y-0.5"
          >
            <Compass className="w-4 h-4" />
            <span>استكشف الفهرس التفاعلي</span>
          </button>
          <button
            onClick={onStartFirstLesson}
            className="flex items-center gap-2 bg-[#dff5fd] text-[#0096cc] hover:bg-[#bce9fa] border border-[#0096cc] px-6 py-3 rounded-full font-bold text-sm transition-transform hover:-translate-y-0.5"
          >
            <Play className="w-4 h-4" />
            <span>ابدأ الدرس الأول (الحروف)</span>
          </button>
        </div>
      </div>
    </section>
  );
};
