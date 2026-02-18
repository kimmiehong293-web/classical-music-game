/**
 * RoundSelector component
 * Playful number selection for choosing game rounds.
 * Features bouncy animations and warm color palette.
 */

interface RoundSelectorProps {
  selectedRounds: number;
  onRoundsChange: (rounds: number) => void;
  label: string;
}

const ROUND_OPTIONS = [3, 5, 7, 10] as const;

export default function RoundSelector({
  selectedRounds,
  onRoundsChange,
  label,
}: RoundSelectorProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Label with display font */}
      <p className="font-display text-xl text-purple-700 font-semibold">
        {label}
      </p>

      {/* Round option buttons */}
      <div className="flex gap-3">
        {ROUND_OPTIONS.map((rounds, index) => (
          <button
            key={rounds}
            onClick={() => onRoundsChange(rounds)}
            className={`w-14 h-14 md:w-16 md:h-16 font-display text-2xl font-bold rounded-2xl transition-all duration-200 ${
              selectedRounds === rounds
                ? "bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-300/50 scale-110 ring-4 ring-purple-200"
                : "bg-white text-purple-600 shadow-md hover:shadow-lg hover:scale-105 hover:bg-purple-50"
            }`}
            style={{
              animationDelay: `${index * 0.05}s`,
            }}
            aria-label={`Select ${rounds} rounds`}
            aria-pressed={selectedRounds === rounds}
          >
            {rounds}
          </button>
        ))}
      </div>
    </div>
  );
}
