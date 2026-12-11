'use client';

import React from 'react';
import { Lesson } from '../data/curriculumData';
import { BookOpen, CheckCircle, ArrowLeft } from 'lucide-react';

interface CurriculumNavProps {
  lessons: Lesson[];
  completedLessons: string[];
  onSelectLesson: (lessonId: string) => void;
}

export const CurriculumNav: React.FC<CurriculumNavProps> = ({
  lessons,
  completedLessons,
  onSelectLesson,
}) => {
  return (
    <nav id="toc-index" className="my-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-black text-[#2e1a28] flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-[#c2207f]" />
          فهرس الدروس المنهجية (Curriculum Index)
        </h2>
        <span className="text-xs text-[#604868] font-bold bg-[#ebe0f7] px-3 py-1 rounded-full border border-[#7c52aa]">
          12 درساً متكاملاً
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {lessons.map((lesson) => {
          const isDone = completedLessons.includes(lesson.id);
          return (
            <div
              key={lesson.id}
              onClick={() => onSelectLesson(lesson.id)}
              className={`cursor-pointer bg-white border-2 rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between ${
                isDone
                  ? 'border-green-400 bg-green-50/40'
                  : 'border-[#dcc8e0] hover:border-[#c2207f]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#f8eef8] text-[#7c52aa] border border-[#907898]">
                    {lesson.badgeAr}
                  </span>
                  {isDone ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                      <CheckCircle className="w-3.5 h-3.5" /> مكتمل
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-gray-400">
                      درس #{lesson.num}
                    </span>
                  )}
                </div>

                <h3 className="font-extrabold text-base text-[#2e1a28] mb-1">
                  {lesson.titleAr}
                </h3>
                <p className="text-xs text-[#604868] en-sub mb-3">
                  {lesson.titleEn}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2 text-xs font-bold text-[#c2207f]">
                <span>انتقل للدرس</span>
                <ArrowLeft className="w-4 h-4 transform transition-transform group-hover:-translate-x-1" />
              </div>
            </div>
          );
        })}
      </div>
    </nav>
  );
};
