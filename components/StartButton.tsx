"use client";

/**
 * StartButton component
 * Large, inviting button with gradient and playful hover effects.
 * Navigates to play page with rounds and student name.
 */

import { useRouter } from "next/navigation";

interface StartButtonProps {
  text: string;
  rounds: number;
  studentName?: string;
}

export default function StartButton({ text, rounds, studentName }: StartButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    const params = new URLSearchParams();
    params.set("rounds", rounds.toString());
    if (studentName) {
      params.set("student", studentName);
    }
    router.push(`/play?${params.toString()}`);
  };

  return (
    <button
      onClick={handleClick}
      className="group relative px-12 py-5 font-display text-2xl font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 rounded-full shadow-lg shadow-rose-300/40 hover:shadow-xl hover:shadow-rose-400/50 hover:scale-105 active:scale-95 transition-all duration-200 overflow-hidden"
      aria-label={text}
    >
      {/* Animated shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

      {/* Button text */}
      <span className="relative z-10 flex items-center gap-3">
        {text}
        {/* Play icon */}
        <span className="inline-block transition-transform group-hover:translate-x-1">
          &#9658;
        </span>
      </span>
    </button>
  );
}
