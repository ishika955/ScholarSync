// ScoreMeter.js
// A circular SVG progress ring showing the success probability

export default function ScoreMeter({ score }) {
  // SVG circle math
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const progress = ((100 - score) / 100) * circumference; // how much to "unfill"

  // Color based on score
  const color = score >= 70 ? '#22d3ee' : score >= 50 ? '#a855f7' : '#94a3b8';

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      {/* SVG Ring */}
      <svg
        className="absolute inset-0 -rotate-90"
        width="64"
        height="64"
        viewBox="0 0 64 64"
      >
        {/* Background ring */}
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="4"
        />
        {/* Progress ring */}
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={progress}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
    </div>
  );
}
