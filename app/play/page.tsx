"use client";

/**
 * Play Page - Comparison Round Screen
 *
 * Implements "Champion Stays" system with beautiful storybook aesthetics.
 * Passes student name through to results for tracking.
 */

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { translations, Language, formatText } from "@/lib/translations";
import { pieces, MusicPiece } from "@/lib/musicData";
import TopBar from "@/components/TopBar";
import PieceCard from "@/components/PieceCard";

function PlayContent() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>("en");
  const searchParams = useSearchParams();
  const totalRounds = parseInt(searchParams.get("rounds") || "5", 10);
  const studentName = searchParams.get("student") || "";

  const [currentRound, setCurrentRound] = useState(1);
  const [shuffledPieces, setShuffledPieces] = useState<MusicPiece[]>([]);
  const [currentChampion, setCurrentChampion] = useState<MusicPiece | null>(null);

  // Shuffle pieces once when component mounts
  useEffect(() => {
    const numPiecesNeeded = totalRounds + 1;
    const shuffled = [...pieces].sort(() => Math.random() - 0.5).slice(0, numPiecesNeeded);
    setShuffledPieces(shuffled);
  }, [totalRounds]);

  const t = translations[language];

  const roundIndicatorText = formatText(t.roundIndicator, {
    current: currentRound,
    total: totalRounds,
  });

  // Determine current matchup
  const getCurrentMatchup = (): [MusicPiece, MusicPiece] | null => {
    if (shuffledPieces.length < 2) return null;

    if (currentRound === 1) {
      return [shuffledPieces[0], shuffledPieces[1]];
    } else if (currentChampion) {
      const challengerIndex = currentRound;
      if (challengerIndex < shuffledPieces.length) {
        return [currentChampion, shuffledPieces[challengerIndex]];
      }
    }
    return null;
  };

  const currentMatchup = getCurrentMatchup();

  const handleLike = (selectedPiece: MusicPiece) => {
    console.log(`User selected piece: ${selectedPiece.id} in round ${currentRound}`);
    setCurrentChampion(selectedPiece);

    if (currentRound < totalRounds) {
      setCurrentRound(currentRound + 1);
    } else {
      console.log("Game complete! Final champion:", selectedPiece.id);
      // Navigate to results with winner and student info
      const params = new URLSearchParams();
      params.set("winner", selectedPiece.id);
      params.set("rounds", totalRounds.toString());
      if (studentName) {
        params.set("student", studentName);
      }
      router.push(`/results?${params.toString()}`);
    }
  };

  // Loading state
  if (!currentMatchup) {
    return (
      <main className="min-h-screen bg-play-gradient flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-purple-300 border-t-purple-600 rounded-full animate-spin" />
          <p className="font-display text-xl text-purple-700">Loading pieces...</p>
        </div>
      </main>
    );
  }

  const [pieceA, pieceB] = currentMatchup;
  const pieceAIsChampion = currentRound > 1 && currentChampion?.id === pieceA.id;

  return (
    <main className="min-h-screen bg-play-gradient bg-music-pattern flex flex-col relative overflow-hidden">
      {/* Floating decorative musical notes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute top-[20%] left-[5%] text-4xl text-purple-300/30 animate-float">
          ♪
        </span>
        <span className="absolute top-[40%] right-[8%] text-3xl text-pink-300/30 animate-float-delayed">
          ♫
        </span>
        <span className="absolute bottom-[30%] left-[12%] text-5xl text-sky-300/20 animate-float">
          ♩
        </span>
        <span className="absolute bottom-[15%] right-[15%] text-4xl text-purple-300/25 animate-float-delayed">
          ♬
        </span>
      </div>

      {/* Top navigation bar */}
      <TopBar
        currentLanguage={language}
        onLanguageChange={setLanguage}
        backButtonText={t.backButton}
        roundIndicatorText={roundIndicatorText}
      />

      {/* Student name indicator */}
      {studentName && (
        <div className="text-center py-2 relative z-10">
          <span className="inline-block px-4 py-1 bg-white/60 backdrop-blur-sm rounded-full text-purple-700 font-medium text-sm">
            &#128100; {studentName}
          </span>
        </div>
      )}

      {/* Main content area with two piece cards */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 px-4 py-6 relative z-10">
        {/* Piece Card A (Champion in rounds 2+) */}
        <div className="animate-scale-in" style={{ animationDelay: "0.1s" }}>
          <PieceCard
            key={`${currentRound}-A-${pieceA.id}`}
            composerName={pieceA.composer[language]}
            pieceTitle={pieceA.title[language]}
            audioSrc={pieceA.audioSrc}
            coverSrc={pieceA.coverSrc}
            gradientFrom="from-blue-400"
            gradientTo="to-purple-500"
            playButtonText={t.playButton}
            likeButtonText={t.likeButton}
            isChampion={pieceAIsChampion}
            championLabel={t.currentFavorite}
            onLike={() => handleLike(pieceA)}
          />
        </div>

        {/* Visual separator */}
        <div className="flex flex-col items-center gap-2">
          {/* Desktop: vertical line with VS */}
          <div className="hidden md:flex flex-col items-center gap-2">
            <div className="w-1 h-16 bg-white/40 rounded-full" />
            <div className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full shadow-md">
              <span className="font-display text-2xl font-bold text-purple-600">VS</span>
            </div>
            <div className="w-1 h-16 bg-white/40 rounded-full" />
          </div>
          {/* Mobile: horizontal VS */}
          <div className="md:hidden px-6 py-2 bg-white/60 backdrop-blur-sm rounded-full shadow-md">
            <span className="font-display text-xl font-bold text-purple-600">VS</span>
          </div>
        </div>

        {/* Piece Card B (Challenger) */}
        <div className="animate-scale-in" style={{ animationDelay: "0.2s" }}>
          <PieceCard
            key={`${currentRound}-B-${pieceB.id}`}
            composerName={pieceB.composer[language]}
            pieceTitle={pieceB.title[language]}
            audioSrc={pieceB.audioSrc}
            coverSrc={pieceB.coverSrc}
            gradientFrom="from-orange-400"
            gradientTo="to-pink-500"
            playButtonText={t.playButton}
            likeButtonText={t.likeButton}
            isChampion={false}
            championLabel={t.currentFavorite}
            onLike={() => handleLike(pieceB)}
          />
        </div>
      </div>
    </main>
  );
}

function PlayLoading() {
  return (
    <main className="min-h-screen bg-play-gradient flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-purple-300 border-t-purple-600 rounded-full animate-spin" />
        <p className="font-display text-xl text-purple-700">Loading...</p>
      </div>
    </main>
  );
}

export default function PlayPage() {
  return (
    <Suspense fallback={<PlayLoading />}>
      <PlayContent />
    </Suspense>
  );
}
