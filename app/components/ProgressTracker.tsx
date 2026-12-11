'use client';

import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';

interface ProgressTrackerProps {
  completedCount: number;
  totalLessons: number;
  totalScore: number;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  completedCount,
  totalLessons,
  totalScore,
}) => {
  const percentage = Math.round((completedCount / totalLessons) * 100);

  return (
    <div className="bg-[#f8eef8] border-2 border-[#907898] rounded-2xl p-4 shadow-sm my-4">
      <div className="flex items-center justify-between gap-4 mb-2">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#c2207f]" />
          <span className="font-bold text-sm text-[#2e1a28]">
            إنجاز الطفل في المنهج (Student Progress)
          </span>
        </div>
        <span className="text-xs font-black bg-[#c2207f] text-white px-3 py-1 rounded-full">
          {percentage}% أكملت
        </span>
      </div>

      {/* Bar */}
      <div className="w-full bg-white h-4 rounded-full overflow-hidden border border-[#dcc8e0]">
        <div
          className="bg-gradient-to-r from-[#c2207f] to-[#7c52aa] h-full transition-all duration-500 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex justify-between items-center text-xs text-[#604868] mt-2 font-medium">
        <span>{completedCount} من أصل {totalLessons} درساً مكتملة</span>
        <span className="flex items-center gap-1 font-bold text-[#7c52aa]">
          <Award className="w-3.5 h-3.5" /> مجموع النقاط: {totalScore}
        </span>
      </div>
    </div>
  );
};
