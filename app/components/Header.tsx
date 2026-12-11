'use client';

import React from 'react';
import { Sparkles, Globe, Award, RotateCcw } from 'lucide-react';

interface HeaderProps {
  showEnglish: boolean;
  onToggleEnglish: () => void;
  completedCount: number;
  totalLessons: number;
  totalScore: number;
  onResetProgress: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  showEnglish,
  onToggleEnglish,
  completedCount,
  totalLessons,
  totalScore,
  onResetProgress,
}) => {
  return (
    <header className="w-full bg-white/90 backdrop-blur-md border-b-2 border-[#dcc8e0] sticky top-0 z-40 px-4 py-3 shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#c2207f] text-white flex items-center justify-center font-bold text-xl shadow-md">
            ق
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-[#2e1a28] leading-tight flex items-center gap-2">
              أكاديمية براعم القرآن
              <span className="text-xs bg-[#ebe0f7] text-[#7c52aa] px-2 py-0.5 rounded-full border border-[#7c52aa]">
                الأعاجم
              </span>
            </h1>
            <p className="text-xs text-[#604868] dir-ltr">
              Kids Quran & Arabic Explorer
            </p>
          </div>
        </div>

        {/* Actions & Score */}
        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={onToggleEnglish}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
              showEnglish
                ? 'bg-[#0096cc] text-white border-[#0096cc]'
                : 'bg-gray-100 text-gray-700 border-gray-300'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            {showEnglish ? 'الإنجليزية مفعّلة (EN On)' : 'إخفاء الإنجليزية (EN Off)'}
          </button>

          <div className="flex items-center gap-2 bg-[#f8eef8] px-3 py-1.5 rounded-full border border-[#907898] text-xs font-bold text-[#2e1a28]">
            <Award className="w-4 h-4 text-[#c2207f]" />
            <span>التقدم: {completedCount}/{totalLessons}</span>
            <span className="text-xs text-[#7c52aa]">({totalScore} نقطة)</span>
          </div>

          <button
            onClick={onResetProgress}
            title="إعادة ضبط الإنجاز"
            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
