"use client";

/**
 * TopBar component for the Play screen.
 * Glass-morphism style header with back button, round indicator, and language toggle.
 */

import { useRouter } from "next/navigation";
import { Language } from "@/lib/translations";
import LanguageToggle from "./LanguageToggle";

interface TopBarProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  backButtonText: string;
  roundIndicatorText: string;
}

export default function TopBar({
  currentLanguage,
  onLanguageChange,
  backButtonText,
  roundIndicatorText,
}: TopBarProps) {
  const router = useRouter();

  return (
    <header className="w-full p-4 flex items-center justify-between glass-card border-b border-white/30">
      {/* Back button */}
      <button
        onClick={() => router.push("/")}
        className="flex items-center gap-2 px-4 py-2 font-semibold text-purple-700 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
        aria-label={backButtonText}
      >
        <span className="text-lg" aria-hidden="true">
          &#8592;
        </span>
        <span className="hidden sm:inline">{backButtonText}</span>
      </button>

      {/* Round indicator - pill badge */}
      <div className="px-5 py-2 bg-white/80 rounded-full shadow-md">
        <span className="font-display text-lg md:text-xl font-bold text-purple-700">
          {roundIndicatorText}
        </span>
      </div>

      {/* Language toggle */}
      <LanguageToggle
        currentLanguage={currentLanguage}
        onLanguageChange={onLanguageChange}
      />
    </header>
  );
}
