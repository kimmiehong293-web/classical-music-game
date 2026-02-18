"use client";

/**
 * Results Page - Winner Reveal Screen
 *
 * Celebrates the final champion and saves the result to the student's profile.
 * Shows composer and piece information with beautiful animations.
 */

import { useState, useEffect, Suspense, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { translations, Language } from "@/lib/translations";
import { pieces, MusicPiece } from "@/lib/musicData";
import LanguageToggle from "@/components/LanguageToggle";

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const winnerId = searchParams.get("winner");
  const studentName = searchParams.get("student") || "";
  const rounds = parseInt(searchParams.get("rounds") || "5", 10);

  const [language, setLanguage] = useState<Language>("en");
  const [isPlaying, setIsPlaying] = useState(false);
  const [saved, setSaved] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [winner, setWinner] = useState<MusicPiece | null>(null);

  // Find the winning piece
  useEffect(() => {
    if (winnerId) {
      const found = pieces.find((p) => p.id === winnerId);
      setWinner(found || null);
    }
  }, [winnerId]);

  // Save result to student's profile
  useEffect(() => {
    if (winner && studentName && !saved) {
      const saveResult = async () => {
        try {
          await fetch(`/api/students/${encodeURIComponent(studentName)}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              winnerId: winner.id,
              winnerTitle: winner.title.en,
              winnerComposer: winner.composer.en,
              moodTags: winner.moodTags,
              tempo: winner.tempo,
              rounds: rounds,
            }),
          });
          setSaved(true);
          console.log("Game result saved for", studentName);
        } catch (error) {
          console.error("Failed to save game result:", error);
        }
      };
      saveResult();
    }
  }, [winner, studentName, saved, rounds]);

  const t = translations[language];

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((err) => console.error("Playback failed:", err));
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  const handlePlayAgain = () => {
    router.push("/");
  };

  // No winner found
  if (!winnerId) {
    return (
      <main className="min-h-screen bg-results-gradient flex items-center justify-center">
        <div className="text-center p-8">
          <p className="font-display text-2xl font-bold text-purple-700 mb-6">
            {language === "en" ? "No winner found" : "未找到获胜者"}
          </p>
          <button
            onClick={handlePlayAgain}
            className="px-8 py-3 font-display font-bold text-white bg-gradient-to-r from-purple-500 to-purple-600 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            {language === "en" ? "Go Home" : "返回首页"}
          </button>
        </div>
      </main>
    );
  }

  // Loading state
  if (!winner) {
    return (
      <main className="min-h-screen bg-results-gradient flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-amber-300 border-t-amber-600 rounded-full animate-spin" />
          <p className="font-display text-xl text-purple-700">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-results-gradient bg-music-pattern flex flex-col relative overflow-hidden">
      {/* Floating celebratory stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute top-[10%] left-[15%] text-3xl text-amber-400/50 animate-sparkle">
          &#9733;
        </span>
        <span className="absolute top-[15%] right-[20%] text-4xl text-amber-300/40 animate-sparkle" style={{ animationDelay: "0.3s" }}>
          &#9733;
        </span>
        <span className="absolute top-[25%] left-[8%] text-2xl text-yellow-400/50 animate-sparkle" style={{ animationDelay: "0.6s" }}>
          &#9733;
        </span>
        <span className="absolute top-[20%] right-[10%] text-3xl text-amber-400/40 animate-sparkle" style={{ animationDelay: "0.9s" }}>
          &#9733;
        </span>
        <span className="absolute bottom-[30%] left-[12%] text-4xl text-purple-300/30 animate-float">
          ♪
        </span>
        <span className="absolute bottom-[20%] right-[15%] text-3xl text-pink-300/30 animate-float-delayed">
          ♫
        </span>
      </div>

      {/* Header */}
      <header className="w-full p-4 flex justify-between items-center relative z-10">
        <button
          onClick={handlePlayAgain}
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
      <div className="flex-1 flex flex-col items-center px-4 py-6 gap-6 max-w-2xl mx-auto w-full relative z-10">
        {/* Student indicator */}
        {studentName && (
          <div className="text-center animate-scale-in">
            <span className="inline-block px-4 py-1.5 bg-white/70 backdrop-blur-sm rounded-full text-purple-700 font-medium">
              &#128100; {studentName}
            </span>
          </div>
        )}

        {/* Winner announcement */}
        <div className="text-center animate-scale-in">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-white px-8 py-3 rounded-full shadow-lg shadow-amber-300/50 animate-pulse-soft">
            <span className="text-2xl animate-sparkle">&#9733;</span>
            <span className="font-display text-xl md:text-2xl font-bold">
              {t.yourFavorite}
            </span>
            <span className="text-2xl animate-sparkle" style={{ animationDelay: "0.5s" }}>&#9733;</span>
          </div>
        </div>

        {/* Winner card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 w-full animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <audio ref={audioRef} src={winner.audioSrc} preload="metadata" />

          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            {/* Cover art */}
            <div className="w-40 h-40 rounded-2xl overflow-hidden shadow-lg shadow-purple-200/50 flex-shrink-0 ring-4 ring-amber-200">
              <img
                src={winner.coverSrc}
                alt={winner.title[language]}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>

            {/* Title and composer */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="font-display text-2xl md:text-3xl font-bold text-purple-700 mb-2">
                {winner.title[language]}
              </h1>
              <p className="text-lg text-gray-500 mb-4">
                {winner.composer[language]}
              </p>

              {/* Play button */}
              <button
                onClick={togglePlay}
                className={`inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-teal-400 to-teal-500 text-white rounded-full font-display font-bold shadow-lg shadow-teal-200/50 hover:shadow-xl hover:scale-105 active:scale-95 transition-all ${
                  isPlaying ? "animate-pulse-soft" : ""
                }`}
              >
                {isPlaying ? (
                  <>
                    <div className="flex gap-1">
                      <div className="w-2 h-5 bg-white rounded-sm" />
                      <div className="w-2 h-5 bg-white rounded-sm" />
                    </div>
                    <span>{language === "en" ? "Pause" : "暂停"}</span>
                  </>
                ) : (
                  <>
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent" />
                    <span>{t.playButton}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Saved confirmation */}
        {studentName && saved && (
          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full animate-scale-in">
            <span>&#10003;</span>
            <span className="font-medium">{t.savedToProfile}</span>
          </div>
        )}

        {/* About the Composer */}
        <div className="bg-white rounded-3xl shadow-xl p-6 w-full animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <h2 className="font-display text-xl font-bold text-purple-700 mb-4 flex items-center gap-2">
            <span className="text-2xl">&#127929;</span>
            {t.aboutComposer}
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            {winner.aboutComposer[language]}
          </p>
        </div>

        {/* About This Piece */}
        <div className="bg-white rounded-3xl shadow-xl p-6 w-full animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <h2 className="font-display text-xl font-bold text-purple-700 mb-4 flex items-center gap-2">
            <span className="text-2xl">&#127926;</span>
            {t.aboutPiece}
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            {winner.aboutPiece[language]}
          </p>
        </div>

        {/* Play Again button */}
        <button
          onClick={handlePlayAgain}
          className="w-full max-w-sm py-4 font-display text-xl font-bold text-white bg-gradient-to-r from-purple-500 via-purple-600 to-pink-500 rounded-full shadow-lg shadow-purple-300/50 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          {t.playAgain}
        </button>
      </div>
    </main>
  );
}

function ResultsLoading() {
  return (
    <main className="min-h-screen bg-results-gradient flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-amber-300 border-t-amber-600 rounded-full animate-spin" />
        <p className="font-display text-xl text-purple-700">Loading...</p>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<ResultsLoading />}>
      <ResultsContent />
    </Suspense>
  );
}
