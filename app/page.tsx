'use client';

import React, { useState, useEffect } from 'react';
import { LESSONS, Lesson } from './data/curriculumData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProgressTracker } from './components/ProgressTracker';
import { CurriculumNav } from './components/CurriculumNav';
import { LessonCard } from './components/LessonCard';
import { QuizModal } from './components/QuizModal';
import { Footer } from './components/Footer';

export default function HomePage() {
  const [showEnglish, setShowEnglish] = useState(true);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [totalScore, setTotalScore] = useState(0);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);

  // Load persistence
  useEffect(() => {
    try {
      const savedCompleted = localStorage.getItem('quran_kids_completed');
      if (savedCompleted) {
        const parsed = JSON.parse(savedCompleted);
        if (Array.isArray(parsed)) {
          setCompletedLessons(parsed);
          setTotalScore(parsed.length * 10);
        }
      }
    } catch (e) {
      console.warn('localStorage unavailable', e);
    }
  }, []);

  // Update body class for showEnglish
  useEffect(() => {
    if (showEnglish) {
      document.body.classList.remove('hide-english');
    } else {
      document.body.classList.add('hide-english');
    }
  }, [showEnglish]);

  const handleToggleEnglish = () => {
    setShowEnglish((prev) => !prev);
  };

  const handleResetProgress = () => {
    if (confirm('هل أنت تأكد من إعادة ضبط التقدم والنقاط إلى الصفر؟')) {
      setCompletedLessons([]);
      setTotalScore(0);
      try {
        localStorage.removeItem('quran_kids_completed');
      } catch (e) {}
    }
  };

  const handleSelectLessonNav = (lessonId: string) => {
    const el = document.getElementById(lessonId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCompleteQuiz = (lessonId: string, isCorrect: boolean) => {
    if (isCorrect && !completedLessons.includes(lessonId)) {
      const updated = [...completedLessons, lessonId];
      setCompletedLessons(updated);
      setTotalScore(updated.length * 10);
      try {
        localStorage.setItem('quran_kids_completed', JSON.stringify(updated));
      } catch (e) {}
    }
  };

  const activeLesson = LESSONS.find((l) => l.id === activeQuizId) || null;

  return (
    <div className="min-h-screen flex flex-col bg-[#fef7ff]">
      {/* Navbar Header */}
      <Header
        showEnglish={showEnglish}
        onToggleEnglish={handleToggleEnglish}
        completedCount={completedLessons.length}
        totalLessons={LESSONS.length}
        totalScore={totalScore}
        onResetProgress={handleResetProgress}
      />

      {/* Main Container */}
      <main className="page-grid flex-1">
        {/* Hero Section */}
        <Hero
          onStartFirstLesson={() => handleSelectLessonNav('l1')}
          onExploreToc={() => handleSelectLessonNav('toc-index')}
        />

        {/* Progress Tracker */}
        <ProgressTracker
          completedCount={completedLessons.length}
          totalLessons={LESSONS.length}
          totalScore={totalScore}
        />

        {/* Curriculum Index Grid */}
        <CurriculumNav
          lessons={LESSONS}
          completedLessons={completedLessons}
          onSelectLesson={handleSelectLessonNav}
        />

        {/* Lessons List */}
        <div id="lessons-container">
          {LESSONS.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              isCompleted={completedLessons.includes(lesson.id)}
              onOpenQuiz={(id) => setActiveQuizId(id)}
            />
          ))}
        </div>
      </main>

      {/* Quiz Modal */}
      {activeLesson && (
        <QuizModal
          lesson={activeLesson}
          onClose={() => setActiveQuizId(null)}
          onCompleteQuiz={handleCompleteQuiz}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
