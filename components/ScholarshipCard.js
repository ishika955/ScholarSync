// ScholarshipCard.js
// Displays a single scholarship with match score, priority, and deadline

export default function ScholarshipCard({ scholarship, rank, highlight }) {
  // Color for deadline badge
  const deadlineColors = {
    Urgent: 'bg-red-500/15 text-red-400 border-red-500/30',
    Soon: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
    Later: 'bg-green-500/15 text-green-400 border-green-500/30',
  };

  // Color for priority tag
  const priorityColors = {
    'High Fit': 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    'Medium Fit': 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    'Stretch': 'bg-slate-500/15 text-slate-400 border-slate-500/30',
  };

  // Match score ring color
  const scoreColor = scholarship.matchScore >= 75
    ? 'text-cyan-400'
    : scholarship.matchScore >= 50
    ? 'text-purple-400'
    : 'text-slate-400';

  return (
    <div className={`relative rounded-2xl p-5 border transition-all hover:scale-[1.02] hover:shadow-xl
      ${highlight
        ? 'bg-gradient-to-br from-blue-900/30 to-cyan-900/20 border-cyan-500/30 hover:border-cyan-400/50'
        : 'bg-white/5 border-white/10 hover:border-white/20'
      }`}
    >
      {/* Rank badge for top 3 */}
      {rank && (
        <div className="absolute -top-3 -left-3 w-7 h-7 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black font-black text-xs shadow-lg">
          #{rank}
        </div>
      )}

      {/* Header row: name + match score */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="font-bold text-white leading-tight text-sm">{scholarship.name}</h3>
          <p className="text-slate-500 text-xs mt-0.5">{scholarship.provider}</p>
        </div>
        {/* Match percentage badge */}
        <div className={`text-xl font-black shrink-0 ${scoreColor}`}>
          {scholarship.matchScore}%
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-400 text-xs leading-relaxed mb-4">
        {scholarship.description}
      </p>

      {/* Amount */}
      <div className="text-white font-semibold text-sm mb-3">
        💰 {scholarship.amount}
      </div>

      {/* Tags row */}
      <div className="flex flex-wrap gap-2 mb-4">
        {/* Deadline tag */}
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${deadlineColors[scholarship.deadline] || deadlineColors.Later}`}>
          ⏰ {scholarship.deadline}
        </span>
        {/* Priority tag */}
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${priorityColors[scholarship.priority] || priorityColors.Stretch}`}>
          {scholarship.priority}
        </span>
      </div>

      {/* Apply button */}
      <a
        href={scholarship.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full text-center py-2.5 rounded-xl text-sm font-semibold bg-white/8 border border-white/15 text-white hover:bg-cyan-500/20 hover:border-cyan-500/40 hover:text-cyan-300 transition-all"
      >
        Apply Now →
      </a>
    </div>
  );
}
