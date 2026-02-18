"use client";

/**
 * Home Page - Little Music Connoisseur
 *
 * Two-step flow:
 * 1. Student enters their name (or selects from recent students)
 * 2. Student selects number of rounds and starts the game
 *
 * Tracks each student's preferences over time.
 */

import { useState } from "react";
import { translations, Language } from "@/lib/translations";
import LanguageToggle from "@/components/LanguageToggle";
import RoundSelector from "@/components/RoundSelector";
import StartButton from "@/components/StartButton";
import PianoIcon from "@/components/PianoIcon";
import StudentSelector from "@/components/StudentSelector";

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [rounds, setRounds] = useState<number>(5);
  const [studentName, setStudentName] = useState<string | null>(null);

  const t = translations[language];

  // Step 1: Student selector
  if (!studentName) {
    return (
      <main className="min-h-screen bg-home-gradient bg-music-pattern flex flex-col relative overflow-hidden">
        {/* Floating decorative musical notes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute top-[15%] left-[10%] text-4xl text-purple-300/40 animate-float">
            ♪
          </span>
          <span className="absolute top-[25%] right-[15%] text-3xl text-pink-300/40 animate-float-delayed">
            ♫
          </span>
          <span className="absolute top-[60%] left-[8%] text-5xl text-amber-300/30 animate-float">
            ♩
          </span>
          <span className="absolute top-[70%] right-[12%] text-4xl text-purple-300/30 animate-float-delayed">
            ♬
          </span>
        </div>

        {/* Header with language toggle */}
        <header className="w-full p-4 flex justify-end relative z-10">
          <LanguageToggle
            currentLanguage={language}
            onLanguageChange={setLanguage}
          />
        </header>

        {/* Main content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12 gap-6 relative z-10">
          {/* Decorative piano icon */}
          <div className="animate-float mb-2">
            <PianoIcon />
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-purple-700 text-center leading-tight drop-shadow-sm">
            {t.title}
          </h1>

          {/* Student selector card */}
          <StudentSelector
            onStudentSelected={setStudentName}
            titleText={t.whatsYourName}
            placeholderText={t.enterNamePlaceholder}
            continueText={t.continueButton}
            recentStudentsText={t.recentStudents}
          />
        </div>
      </main>
    );
  }

  // Step 2: Round selection and start
  return (
    <main className="min-h-screen bg-home-gradient bg-music-pattern flex flex-col relative overflow-hidden">
      {/* Floating decorative musical notes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute top-[15%] left-[10%] text-4xl text-purple-300/40 animate-float">
          ♪
        </span>
        <span className="absolute top-[25%] right-[15%] text-3xl text-pink-300/40 animate-float-delayed">
          ♫
        </span>
        <span className="absolute top-[60%] left-[8%] text-5xl text-amber-300/30 animate-float">
          ♩
        </span>
        <span className="absolute top-[70%] right-[12%] text-4xl text-purple-300/30 animate-float-delayed">
          ♬
        </span>
        <span className="absolute bottom-[20%] left-[20%] text-3xl text-rose-300/40 animate-float">
          ♪
        </span>
      </div>

      {/* Header */}
      <header className="w-full p-4 flex justify-between items-center relative z-10">
        {/* Back button to change student */}
        <button
          onClick={() => setStudentName(null)}
          className="flex items-center gap-2 px-4 py-2 font-semibold text-purple-700 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <span>&#8592;</span>
          <span className="hidden sm:inline">{t.backButton}</span>
        </button>

        <LanguageToggle
          currentLanguage={language}
          onLanguageChange={setLanguage}
        />
      </header>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12 gap-6 relative z-10">
        {/* Decorative piano icon */}
        <div className="animate-float">
          <PianoIcon />
        </div>

        {/* Welcome message with student name */}
        <div className="text-center animate-slide-up">
          <p className="text-lg text-purple-600/80 mb-1">{t.welcomeBack},</p>
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-purple-700 leading-tight drop-shadow-sm">
            {studentName}!
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-purple-600/80 text-center max-w-md font-medium animate-slide-up" style={{ animationDelay: "0.1s" }}>
          {t.subtitle}
        </p>

        {/* Round selector */}
        <div className="mt-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <RoundSelector
            selectedRounds={rounds}
            onRoundsChange={setRounds}
            label={t.roundsLabel}
          />
        </div>

        {/* Start button - passes student name */}
        <div className="mt-6 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <StartButton text={t.startButton} rounds={rounds} studentName={studentName} />
        </div>
      </div>
    </main>
  );
}
