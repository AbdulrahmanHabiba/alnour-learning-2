'use client';

import React from 'react';
import { Lesson } from '../data/curriculumData';
import { AlphabetLab } from './labs/AlphabetLab';
import { HeavyLettersLab } from './labs/HeavyLettersLab';
import { SimilarShapesLab, SimilarSoundsLab } from './labs/SimilarShapesLab';
import { PositionsLab, HarakatLab, SukunLab, TanweenLab, ShaddahLab } from './labs/PositionsLab';
import { MaddLab, QalqalahLab, StoppingHamzaLab } from './labs/FinalLabs';
import { BookOpen, HelpCircle, CheckCircle } from 'lucide-react';

interface LessonCardProps {
  lesson: Lesson;
  isCompleted: boolean;
  onOpenQuiz: (lessonId: string) => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({
  lesson,
  isCompleted,
  onOpenQuiz,
}) => {
  const renderLab = (labType: string) => {
    switch (labType) {
      case 'alphabet':
        return <AlphabetLab />;
      case 'heavy':
        return <HeavyLettersLab />;
      case 'similar_shapes':
        return <SimilarShapesLab />;
      case 'similar_sounds':
        return <SimilarSoundsLab />;
      case 'positions':
        return <PositionsLab />;
      case 'harakat':
        return <HarakatLab />;
      case 'sukun':
        return <SukunLab />;
      case 'tanween':
        return <TanweenLab />;
      case 'shaddah':
        return <ShaddahLab />;
      case 'madd':
        return <MaddLab />;
      case 'qalqalah':
        return <QalqalahLab />;
      case 'stopping_hamza':
      default:
        return <StoppingHamzaLab />;
    }
  };

  return (
    <section
      id={lesson.id}
      className={`bg-white border-4 rounded-3xl p-6 md:p-8 my-8 shadow-lg transition-all ${
        isCompleted ? 'border-green-400 bg-green-50/20' : 'border-[#dcc8e0]'
      }`}
    >
      {/* Lesson Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#ebe0f7] text-[#7c52aa] border border-[#7c52aa]">
              {lesson.badgeAr} · {lesson.badgeEn}
            </span>
            {isCompleted && (
              <span className="flex items-center gap-1 text-xs font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full">
                <CheckCircle className="w-3.5 h-3.5" /> درس مكتمل
              </span>
            )}
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-[#2e1a28]">
            الدرس {lesson.num}: {lesson.titleAr}
          </h2>
          <p className="text-xs md:text-sm text-[#604868] en-sub">
            Lesson {lesson.num}: {lesson.titleEn}
          </p>
        </div>

        <button
          onClick={() => onOpenQuiz(lesson.id)}
          className="flex items-center gap-2 bg-[#c2207f] hover:bg-[#a01867] text-white px-5 py-2.5 rounded-full font-bold text-xs shadow transition-transform hover:-translate-y-0.5"
        >
          <HelpCircle className="w-4 h-4" />
          <span>اختبار الدرس (Lesson Quiz)</span>
        </button>
      </div>

      {/* Description */}
      <div className="mb-6">
        <p className="text-gray-800 text-sm md:text-base leading-relaxed font-medium">
          {lesson.descAr}
        </p>
        <p className="text-xs text-gray-500 en-sub mt-1 dir-ltr font-normal">
          {lesson.descEn}
        </p>
      </div>

      {/* Interactive Lab */}
      <div className="mb-8">
        <h3 className="font-extrabold text-sm text-[#7c52aa] mb-2 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-[#c2207f]" />
          المختبر التفاعلي للدرس (Interactive Lesson Lab)
        </h3>
        {renderLab(lesson.labType)}
      </div>

      {/* Juz 'Amma Quranic Examples */}
      {lesson.examples && lesson.examples.length > 0 && (
        <div className="mt-6 bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4">
          <h3 className="font-extrabold text-base text-[#2e1a28] mb-3 flex items-center gap-2">
            <span>📖 أمثلة قرآنية من جزء عم (Juz 'Amma Examples)</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs bg-white rounded-xl border border-gray-200 overflow-hidden">
              <thead className="bg-[#ebe0f7] text-[#7c52aa] font-bold">
                <tr>
                  <th className="p-3 border-b">الكلمة القرآنيّة</th>
                  <th className="p-3 border-b">السورة والآية</th>
                  <th className="p-3 border-b">الترقيم الصوتي</th>
                  <th className="p-3 border-b">المعنى بالإنجليزي</th>
                  <th className="p-3 border-b">ملاحظة التجويد</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {lesson.examples.map((ex, idx) => (
                  <tr key={idx} className="hover:bg-purple-50/50">
                    <td className="p-3 font-bold text-base text-[#c2207f] font-arabic">
                      {ex.wordAr}
                    </td>
                    <td className="p-3 text-gray-600">{ex.surah}</td>
                    <td className="p-3 text-gray-800 font-mono text-[11px] dir-ltr text-right">
                      {ex.transliteration}
                    </td>
                    <td className="p-3 text-gray-600 dir-ltr text-right">
                      {ex.meaningEn}
                    </td>
                    <td className="p-3 text-gray-700">
                      <div>{ex.noteAr}</div>
                      <div className="text-[10px] text-gray-400 en-sub dir-ltr">{ex.noteEn}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
