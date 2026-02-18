"use client";

/**
 * Student Profile Page
 *
 * Shows a student's game history and music preferences:
 * - Total games played
 * - Favorite composers (ranked)
 * - Favorite pieces (ranked)
 * - Recent game history
 */

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { translations, Language } from "@/lib/translations";
import LanguageToggle from "@/components/LanguageToggle";

interface GameRecord {
  date: string;
  winnerId: string;
  winnerTitle: string;
  winnerComposer: string;
  moodTags: string[];
  tempo: string;
  rounds: number;
}

interface StudentData {
  name: string;
  createdAt: string;
  games: GameRecord[];
  stats: {
    totalGames: number;
    favoriteComposers: Record<string, number>;
    favoritePieces: Record<string, number>;
    moodPreferences: Record<string, number>;
    tempoPreferences: Record<string, number>;
  };
}

export default function ProfilePage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = use(params);
  const router = useRouter();
  const [language, setLanguage] = useState<Language>("en");
  const [student, setStudent] = useState<StudentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const t = translations[language];

  // Fetch student data
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await fetch(`/api/students/${encodeURIComponent(name)}`);
        if (!res.ok) {
          throw new Error("Student not found");
        }
        const data = await res.json();
        setStudent(data.student);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [name]);

  // Sort object by value descending and return top N
  const getTopItems = (obj: Record<string, number>, limit: number = 5) => {
    return Object.entries(obj)
      .sort(([, a], [, b]) => b - a)
      .slice(0, limit);
  };

  // Format date
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(language === "zh" ? "zh-CN" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handlePlayAgain = () => {
    router.push("/");
  };

  // Loading state
  if (loading) {
    return (
      <main className="min-h-screen bg-home-gradient flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-purple-300 border-t-purple-600 rounded-full animate-spin" />
          <p className="font-display text-xl text-purple-700">
            {language === "en" ? "Loading profile..." : "加载档案中..."}
          </p>
        </div>
      </main>
    );
  }

  // Error state
  if (error || !student) {
    return (
      <main className="min-h-screen bg-home-gradient flex items-center justify-center">
        <div className="text-center p-8">
          <p className="font-display text-2xl font-bold text-purple-700 mb-6">
            {language === "en" ? "Student not found" : "未找到学生"}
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

  const topComposers = getTopItems(student.stats.favoriteComposers, 5);
  const topMoods = getTopItems(student.stats.moodPreferences, 5);

  return (
    <main className="min-h-screen bg-home-gradient bg-music-pattern flex flex-col relative overflow-hidden">
      {/* Floating notes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute top-[15%] left-[10%] text-4xl text-purple-300/40 animate-float">♪</span>
        <span className="absolute top-[25%] right-[15%] text-3xl text-pink-300/40 animate-float-delayed">♫</span>
        <span className="absolute bottom-[30%] left-[8%] text-5xl text-amber-300/30 animate-float">♩</span>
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
        <LanguageToggle currentLanguage={language} onLanguageChange={setLanguage} />
      </header>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center px-4 py-6 gap-6 max-w-2xl mx-auto w-full relative z-10">
        {/* Profile header */}
        <div className="text-center animate-scale-in">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center shadow-lg mx-auto mb-4">
            <span className="text-5xl text-white">&#128100;</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-purple-700">
            {student.name}
          </h1>
          <p className="text-purple-600/70 mt-2">
            {language === "en" ? "Music Explorer" : "音乐探索者"}
          </p>
        </div>

        {/* Stats summary */}
        <div className="bg-white rounded-3xl shadow-xl p-6 w-full animate-slide-up">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-4 bg-purple-50 rounded-2xl">
              <p className="font-display text-4xl font-bold text-purple-600">
                {student.stats.totalGames}
              </p>
              <p className="text-gray-600 font-medium">
                {language === "en" ? "Games Played" : "游戏次数"}
              </p>
            </div>
            <div className="p-4 bg-amber-50 rounded-2xl">
              <p className="font-display text-4xl font-bold text-amber-600">
                {topComposers.length > 0 ? topComposers[0][1] : 0}
              </p>
              <p className="text-gray-600 font-medium">
                {language === "en" ? "Top Composer Picks" : "最爱作曲家次数"}
              </p>
            </div>
          </div>
        </div>

        {/* Favorite Composers */}
        {topComposers.length > 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-6 w-full animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <h2 className="font-display text-xl font-bold text-purple-700 mb-4 flex items-center gap-2">
              <span className="text-2xl">&#127929;</span>
              {language === "en" ? "Favorite Composers" : "最爱的作曲家"}
            </h2>
            <div className="space-y-3">
              {topComposers.map(([composer, count], index) => (
                <div key={composer} className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                    index === 0 ? "bg-amber-400" : index === 1 ? "bg-gray-400" : index === 2 ? "bg-amber-600" : "bg-purple-300"
                  }`}>
                    {index + 1}
                  </span>
                  <span className="flex-1 font-medium text-gray-700">{composer}</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-bold">
                    {count}x
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Music Mood Preferences */}
        {topMoods.length > 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-6 w-full animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <h2 className="font-display text-xl font-bold text-purple-700 mb-4 flex items-center gap-2">
              <span className="text-2xl">&#127926;</span>
              {language === "en" ? "Preferred Music Moods" : "喜欢的音乐风格"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {topMoods.map(([mood, count]) => (
                <span
                  key={mood}
                  className="px-4 py-2 bg-gradient-to-r from-pink-100 to-purple-100 text-purple-700 rounded-full font-medium"
                >
                  {mood} ({count})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Recent Games */}
        {student.games.length > 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-6 w-full animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <h2 className="font-display text-xl font-bold text-purple-700 mb-4 flex items-center gap-2">
              <span className="text-2xl">&#128197;</span>
              {language === "en" ? "Recent Games" : "最近的游戏"}
            </h2>
            <div className="space-y-4">
              {student.games.slice(-5).reverse().map((game, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-2xl">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-purple-700">{game.winnerTitle}</p>
                    <span className="text-sm text-gray-500">{formatDate(game.date)}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{game.winnerComposer}</p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs px-2 py-1 bg-purple-100 text-purple-600 rounded-full">
                      {game.rounds} {language === "en" ? "rounds" : "轮"}
                    </span>
                    <span className="text-xs px-2 py-1 bg-teal-100 text-teal-600 rounded-full">
                      {game.tempo}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Play Again button */}
        <button
          onClick={handlePlayAgain}
          className="w-full max-w-sm py-4 font-display text-xl font-bold text-white bg-gradient-to-r from-purple-500 via-purple-600 to-pink-500 rounded-full shadow-lg shadow-purple-300/50 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          {language === "en" ? "Play New Game" : "开始新游戏"}
        </button>
      </div>
    </main>
  );
}
