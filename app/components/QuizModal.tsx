'use client';

import React, { useState } from 'react';
import { Lesson } from '../data/curriculumData';
import { X, CheckCircle2, XCircle, Award, Sparkles } from 'lucide-react';

interface QuizModalProps {
  lesson: Lesson;
  onClose: () => void;
  onCompleteQuiz: (lessonId: string, isCorrect: boolean) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  lesson,
  onClose,
  onCompleteQuiz,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    if (selectedIdx !== null) return; // Answered already
    setSelectedIdx(idx);
    const isCorrect = idx === lesson.quiz.correctIdx;
    onCompleteQuiz(lesson.id, isCorrect);
  };

  const isAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === lesson.quiz.correctIdx;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border-4 border-[#c2207f] rounded-3xl max-w-lg w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 text-gray-400 hover:text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 bg-[#ebe0f7] text-[#7c52aa] px-3 py-1 rounded-full text-xs font-bold border border-[#7c52aa] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#c2207f]" />
            <span>اختبار الدرس #{lesson.num} · Lesson Quiz</span>
          </div>
          <h2 className="text-xl font-black text-[#2e1a28]">
            {lesson.titleAr}
          </h2>
          <p className="text-xs text-[#604868] en-sub">
            {lesson.titleEn}
          </p>
        </div>

        {/* Question Block */}
        <div className="bg-[#f8eef8] border-2 border-[#dcc8e0] rounded-2xl p-4 mb-6">
          <p className="font-extrabold text-base text-[#2e1a28] mb-1">
            {lesson.quiz.questionAr}
          </p>
          <p className="text-xs text-[#604868] en-sub">
            {lesson.quiz.questionEn}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {lesson.quiz.options.map((opt, idx) => {
            let optStyle = 'border-gray-200 bg-white hover:border-[#c2207f] hover:bg-pink-50/50';

            if (isAnswered) {
              if (idx === lesson.quiz.correctIdx) {
                optStyle = 'border-green-500 bg-green-50 text-green-900 font-extrabold ring-2 ring-green-300';
              } else if (idx === selectedIdx) {
                optStyle = 'border-red-500 bg-red-50 text-red-900 font-bold';
              } else {
                optStyle = 'border-gray-200 bg-gray-50 opacity-60';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={isAnswered}
                className={`w-full text-right p-4 rounded-xl border-2 transition-all flex items-center justify-between gap-3 ${optStyle}`}
              >
                <div>
                  <span className="block font-bold text-sm">{opt.textAr}</span>
                  <span className="block text-xs text-gray-500 en-sub dir-ltr">{opt.textEn}</span>
                </div>
                {isAnswered && idx === lesson.quiz.correctIdx && (
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                )}
                {isAnswered && idx === selectedIdx && idx !== lesson.quiz.correctIdx && (
                  <XCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback / Explanation Banner */}
        {isAnswered && (
          <div className={`p-4 rounded-2xl border-2 mb-6 ${
            isCorrect ? 'bg-green-50 border-green-400 text-green-900' : 'bg-red-50 border-red-400 text-red-900'
          }`}>
            <div className="flex items-center gap-2 mb-1">
              {isCorrect ? (
                <>
                  <Award className="w-5 h-5 text-green-600" />
                  <span className="font-extrabold text-sm">إجابة صحيحة! أحسنت يا بطل! 🎉 (+10 نقاط)</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-red-600" />
                  <span className="font-extrabold text-sm">إجابة تحتاج مراجعة! حاول مرة أخرى! 💪</span>
                </>
              )}
            </div>
            <p className="text-xs leading-relaxed mt-2 font-medium">
              💡 {lesson.quiz.explanationAr}
            </p>
            <p className="text-xs text-gray-600 en-sub mt-1 dir-ltr font-normal">
              {lesson.quiz.explanationEn}
            </p>
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#c2207f] hover:bg-[#a01867] text-white font-bold px-6 py-2.5 rounded-full text-sm shadow-md transition-transform hover:-translate-y-0.5"
          >
            {isAnswered ? 'متابعة التعلم (Continue)' : 'إغلاق (Close)'}
          </button>
        </div>
      </div>
    </div>
  );
};
