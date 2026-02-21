'use client';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white overflow-hidden relative">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(99,179,237,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,179,237,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[120px] opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-[120px] opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Scholar<span className="text-white">Sync</span>
          </span>
        </div>
        <Link href="/form"
          className="px-5 py-2 bg-white/10 border border-white/20 rounded-full text-sm font-medium hover:bg-white/20 transition-all backdrop-blur-sm">
          Get Started →
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-24 pb-32">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-300 text-sm font-medium">
          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-ping inline-block" />
          AI-Powered Scholarship Matching
        </div>

        <h1 className="text-6xl md:text-7xl font-black leading-tight mb-6 max-w-4xl"
          style={{ fontFamily: "'Syne', sans-serif" }}>
          Find scholarships that{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            actually match you.
          </span>
        </h1>

        <p className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">
          Stop wasting hours on irrelevant applications. ScholarSync analyzes your profile and surfaces only the scholarships you can actually win.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Link href="/form"
            className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-bold text-lg hover:shadow-[0_0_40px_rgba(99,179,237,0.5)] transition-all duration-300 hover:scale-105">
            Start Matching
            <span className="ml-2 group-hover:ml-3 transition-all">→</span>
          </Link>
          <span className="text-slate-500 text-sm">Free · No signup required · 30 seconds</span>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-12 border-t border-white/10 pt-12 max-w-2xl">
          {[
            { value: '50+', label: 'Scholarships Tracked' },
            { value: '94%', label: 'Match Accuracy' },
            { value: '2.3x', label: 'Better Odds' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-black text-cyan-400">{stat.value}</div>
              <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature cards */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-32 grid md:grid-cols-3 gap-6">
        {[
          { icon: '🎯', title: 'Precision Matching', desc: 'Our engine scores each scholarship against your unique profile across 8 dimensions.' },
          { icon: '📊', title: 'Success Probability', desc: 'Know your odds before you apply. Focus energy where it counts most.' },
          { icon: '🔍', title: 'Gap Analysis', desc: 'Get AI insights on exactly what to improve to unlock higher-tier scholarships.' },
        ].map(f => (
          <div key={f.title} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 hover:bg-white/8 transition-all">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-bold text-lg mb-2">{f.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Font import */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&display=swap');
      `}</style>
    </main>
  );
}
