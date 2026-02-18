/**
 * LanguageToggle component
 * A pill-shaped toggle between English and Chinese.
 * Features smooth transitions and clear visual feedback.
 */

import { Language } from "@/lib/translations";

interface LanguageToggleProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function LanguageToggle({
  currentLanguage,
  onLanguageChange,
}: LanguageToggleProps) {
  return (
    <div className="flex items-center bg-white/30 backdrop-blur-sm rounded-full p-1 shadow-md">
      {/* English option */}
      <button
        onClick={() => onLanguageChange("en")}
        className={`px-4 py-1.5 rounded-full font-semibold text-sm transition-all duration-200 ${
          currentLanguage === "en"
            ? "bg-white text-purple-600 shadow-md scale-105"
            : "text-purple-700/70 hover:text-purple-700 hover:bg-white/50"
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>

      {/* Chinese option */}
      <button
        onClick={() => onLanguageChange("zh")}
        className={`px-4 py-1.5 rounded-full font-semibold text-sm transition-all duration-200 ${
          currentLanguage === "zh"
            ? "bg-white text-purple-600 shadow-md scale-105"
            : "text-purple-700/70 hover:text-purple-700 hover:bg-white/50"
        }`}
        aria-label="Switch to Chinese"
      >
        中文
      </button>
    </div>
  );
}
