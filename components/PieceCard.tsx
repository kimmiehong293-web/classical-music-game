"use client";

/**
 * PieceCard component
 * A beautifully styled music piece card with:
 * - Cover art with soft shadows and rounded corners
 * - Composer name and piece title
 * - Animated play/pause button
 * - Smooth progress bar with draggable thumb
 * - Gradient "I like this one" button
 */

import { useState, useRef, useEffect } from "react";

interface PieceCardProps {
  composerName: string;
  pieceTitle: string;
  audioSrc: string;
  coverSrc: string;
  gradientFrom: string;
  gradientTo: string;
  playButtonText: string;
  likeButtonText: string;
  isChampion?: boolean;
  championLabel?: string;
  onLike?: () => void;
}

export default function PieceCard({
  composerName,
  pieceTitle,
  audioSrc,
  coverSrc,
  gradientFrom,
  gradientTo,
  playButtonText,
  likeButtonText,
  isChampion = false,
  championLabel = "Current Favorite",
  onLike,
}: PieceCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Update progress bar as audio plays
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      if (audio.duration && !isDragging) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [isDragging]);

  // Handle seeking via timeline drag/click
  const calculateProgress = (clientX: number) => {
    const bar = progressBarRef.current;
    if (!bar) return 0;
    const rect = bar.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    return percentage;
  };

  const seekToPosition = (percentage: number) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    audio.currentTime = (percentage / 100) * audio.duration;
    setProgress(percentage);
  };

  const handleProgressClick = (e: React.MouseEvent) => {
    const percentage = calculateProgress(e.clientX);
    seekToPosition(percentage);
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const percentage = calculateProgress(clientX);
    setProgress(percentage);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const percentage = calculateProgress(clientX);
    setProgress(percentage);
  };

  const handleDragEnd = () => {
    if (isDragging) {
      seekToPosition(progress);
      setIsDragging(false);
    }
  };

  // Global mouse/touch event handlers for dragging
  useEffect(() => {
    if (!isDragging) return;

    const handleGlobalMove = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const percentage = calculateProgress(clientX);
      setProgress(percentage);
    };

    const handleGlobalEnd = () => {
      seekToPosition(progress);
      setIsDragging(false);
    };

    window.addEventListener("mousemove", handleGlobalMove);
    window.addEventListener("mouseup", handleGlobalEnd);
    window.addEventListener("touchmove", handleGlobalMove);
    window.addEventListener("touchend", handleGlobalEnd);

    return () => {
      window.removeEventListener("mousemove", handleGlobalMove);
      window.removeEventListener("mouseup", handleGlobalEnd);
      window.removeEventListener("touchmove", handleGlobalMove);
      window.removeEventListener("touchend", handleGlobalEnd);
    };
  }, [isDragging, progress]);

  // Toggle play/pause
  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((err) => {
        console.error("Audio playback failed:", err);
      });
    }
    setIsPlaying(!isPlaying);
  };

  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const currentTime = (progress / 100) * duration;

  return (
    <div
      className={`flex flex-col items-center gap-4 p-6 bg-white rounded-3xl shadow-lg w-full max-w-sm relative transition-all duration-300 ${
        isChampion ? "champion-glow ring-4 ring-amber-400 ring-offset-2" : ""
      }`}
    >
      {/* Champion indicator badge */}
      {isChampion && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-yellow-500 text-white text-sm font-display font-bold px-5 py-1.5 rounded-full shadow-lg flex items-center gap-2 z-10 animate-pulse-soft">
          <span className="text-lg animate-sparkle">&#9733;</span>
          <span>{championLabel}</span>
          <span className="text-lg animate-sparkle" style={{ animationDelay: "0.5s" }}>&#9733;</span>
        </div>
      )}

      {/* Hidden audio element */}
      <audio ref={audioRef} src={audioSrc} preload="metadata" />

      {/* Cover art with soft shadow */}
      <div
        className={`w-full aspect-square rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] relative ${
          imageError ? `bg-gradient-to-br ${gradientFrom} ${gradientTo}` : ""
        }`}
      >
        {!imageError ? (
          <img
            src={coverSrc}
            alt={`${pieceTitle} by ${composerName}`}
            className="absolute inset-0 w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          // Fallback: gradient with musical note
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center backdrop-blur-sm">
              <span className="text-4xl text-white/80">&#9835;</span>
            </div>
          </div>
        )}
      </div>

      {/* Composer name */}
      <p className="text-lg text-gray-500 font-medium">{composerName}</p>

      {/* Piece title */}
      <h3 className="font-display text-xl font-bold text-purple-700 text-center leading-tight">
        {pieceTitle}
      </h3>

      {/* Timeline / Progress bar */}
      <div className="w-full flex flex-col gap-2">
        {/* Time display */}
        <div className="flex justify-between text-sm text-gray-400 font-medium tabular-nums">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        {/* Draggable progress bar */}
        <div
          ref={progressBarRef}
          className="relative w-full h-5 bg-gray-100 rounded-full cursor-pointer touch-none select-none"
          onClick={handleProgressClick}
          onMouseDown={handleDragStart}
          onTouchStart={handleDragStart}
          onMouseMove={handleDragMove}
          onTouchMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onTouchEnd={handleDragEnd}
        >
          {/* Filled portion */}
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-full"
            style={{ width: `${progress}%` }}
          />

          {/* Draggable thumb */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full shadow-lg border-3 border-teal-500 transition-transform ${
              isDragging ? "scale-125" : "hover:scale-110"
            }`}
            style={{ left: `${progress}%` }}
          >
            <div className="absolute inset-1.5 bg-gradient-to-br from-teal-400 to-teal-500 rounded-full" />
          </div>
        </div>
      </div>

      {/* Play/Pause button */}
      <button
        onClick={togglePlay}
        className={`w-18 h-18 rounded-full bg-gradient-to-br from-teal-400 to-teal-500 shadow-lg shadow-teal-200/50 flex items-center justify-center hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200 ${
          isPlaying ? "animate-pulse-soft" : ""
        }`}
        style={{ width: "72px", height: "72px" }}
        aria-label={isPlaying ? "Pause" : playButtonText}
      >
        {isPlaying ? (
          // Pause icon
          <div className="flex gap-1.5" aria-hidden="true">
            <div className="w-2.5 h-7 bg-white rounded-sm" />
            <div className="w-2.5 h-7 bg-white rounded-sm" />
          </div>
        ) : (
          // Play icon
          <div
            className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"
            aria-hidden="true"
          />
        )}
      </button>

      {/* "I like this one" button */}
      <button
        onClick={() => {
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
          setIsPlaying(false);
          setProgress(0);
          if (onLike) {
            onLike();
          }
        }}
        className="w-full py-4 font-display text-xl font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 rounded-full shadow-lg shadow-rose-200/50 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
      >
        {likeButtonText}
      </button>
    </div>
  );
}
