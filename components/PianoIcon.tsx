/**
 * PianoIcon component
 * A charming, animated piano illustration for the home screen.
 * Features soft shadows and playful styling.
 */

export default function PianoIcon() {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      {/* Piano body with enhanced shadow */}
      <div className="w-36 h-24 bg-gradient-to-b from-white to-gray-50 rounded-2xl shadow-[0_8px_30px_rgba(147,51,234,0.15)] flex items-end justify-center pb-3 relative overflow-hidden border border-white/50">
        {/* Glossy highlight */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-white/80 to-transparent" />

        {/* White keys */}
        <div className="flex gap-0.5 relative z-10">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-14 bg-gradient-to-b from-gray-50 to-white border border-gray-200 rounded-b-md shadow-sm hover:from-purple-50 hover:to-white transition-colors"
            />
          ))}
        </div>

        {/* Black keys overlay */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 flex" style={{ gap: "6px" }}>
          <div className="w-2.5 h-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-b shadow-md" />
          <div className="w-2.5 h-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-b shadow-md" />
          <div className="w-5" /> {/* Gap for E-F */}
          <div className="w-2.5 h-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-b shadow-md" />
          <div className="w-2.5 h-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-b shadow-md" />
          <div className="w-2.5 h-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-b shadow-md" />
        </div>
      </div>

      {/* Piano legs with wood grain effect */}
      <div className="flex justify-between w-32 -mt-1">
        <div className="w-3 h-5 bg-gradient-to-b from-amber-600 to-amber-800 rounded-b-lg shadow-md" />
        <div className="w-3 h-5 bg-gradient-to-b from-amber-600 to-amber-800 rounded-b-lg shadow-md" />
      </div>

      {/* Pedals */}
      <div className="flex gap-2 mt-1">
        <div className="w-2 h-1.5 bg-amber-400 rounded-full" />
        <div className="w-2 h-1.5 bg-amber-400 rounded-full" />
        <div className="w-2 h-1.5 bg-amber-400 rounded-full" />
      </div>
    </div>
  );
}
