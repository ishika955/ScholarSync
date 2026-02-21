'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ScholarshipCard from '../../components/ScholarshipCard';
import ScoreMeter from '../../components/ScoreMeter';

export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    // Get profile from sessionStorage
    const stored = sessionStorage.getItem('profileData');
    if (!stored) {
      router.push('/form');
      return;
    }

    const profileData = JSON.parse(stored);
    setProfile(profileData);

    // Call both API routes simultaneously
    Promise.all([
      fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData),
      }).then(r => r.json()),

      fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData),
      }).then(r => r.json()),
    ]).then(([matchData, insightData]) => {
      setData(matchData);
      setInsights(insightData);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0a0f1e] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400 text-lg">Running AI analysis...</p>
          <p className="text-slate-600 text-sm mt-1">Matching across 50+ scholarships</p>
        </div>
      </main>
    );
  }

  const topScholarships = data.scholarships.slice(0, 3);
  const restScholarships = data.scholarships.slice(3);

  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white pb-20">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-blue-900/20 to-transparent" />

      {/* Header */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-10 pb-8">
        <Link href="/form" className="text-slate-400 text-sm hover:text-white transition-colors mb-6 inline-block">
          ← Edit Profile
        </Link>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black mb-2">
              Hey {profile?.name?.split(' ')[0] || 'Scholar'}, here are your{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                matches
              </span>
            </h1>
            <p className="text-slate-400">Ranked by fit score · Updated live</p>
          </div>
          {/* Overall score badge */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-6 py-4">
            <ScoreMeter score={insights.successProbability} />
            <div>
              <div className="text-sm text-slate-400">Overall Success Score</div>
              <div className="text-2xl font-black text-cyan-400">{insights.successProbability}%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 space-y-10">
        {/* AI Gap Analysis Box */}
        <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/30 border border-blue-500/30 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🤖</span>
            <span className="font-bold text-blue-300 text-sm uppercase tracking-widest">AI Gap Analysis</span>
          </div>
          <p className="text-white text-lg leading-relaxed mb-4">{insights.gapAnalysis}</p>
          <div className="grid sm:grid-cols-3 gap-3 mt-4">
            {insights.tips.map((tip, i) => (
              <div key={i} className="flex items-start gap-2 bg-white/5 rounded-xl p-3">
                <span className="text-cyan-400 font-bold text-sm mt-0.5">✓</span>
                <span className="text-slate-300 text-sm">{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top 3 Priority Section */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-2">
              <span className="text-yellow-400 text-xl">⭐</span>
              <h2 className="text-xl font-black">Top Matches for You</h2>
            </div>
            <div className="px-3 py-1 bg-yellow-400/10 border border-yellow-400/30 rounded-full text-yellow-300 text-xs font-semibold">
              PRIORITY
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {topScholarships.map((s, i) => (
              <ScholarshipCard key={s.id} scholarship={s} rank={i + 1} highlight />
            ))}
          </div>
        </div>

        {/* Remaining Scholarships */}
        {restScholarships.length > 0 && (
          <div>
            <h2 className="text-xl font-black mb-5">More Opportunities</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {restScholarships.map(s => (
                <ScholarshipCard key={s.id} scholarship={s} />
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="text-center pt-8 border-t border-white/10">
          <p className="text-slate-400 mb-4">Want better matches? Update your profile.</p>
          <Link href="/form"
            className="px-8 py-3 border border-cyan-500/50 text-cyan-400 rounded-xl font-semibold hover:bg-cyan-500/10 transition-all">
            Update Profile
          </Link>
        </div>
      </div>
    </main>
  );
}
