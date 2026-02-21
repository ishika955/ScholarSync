'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const fields = [
  'Computer Science', 'Engineering', 'Medicine', 'Law', 'Business',
  'Arts & Humanities', 'Social Sciences', 'Agriculture', 'Architecture', 'Other'
];

export default function FormPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    gpa: '',
    income: '',
    category: 'General',
    field: 'Computer Science',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Store form data in sessionStorage so results page can read it
    sessionStorage.setItem('profileData', JSON.stringify(form));
    // Small delay to show loading state
    setTimeout(() => {
      router.push('/results');
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white flex flex-col items-center justify-center px-6 py-16">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(99,179,237,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,179,237,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />
      <div className="absolute top-40 right-20 w-72 h-72 bg-purple-600 rounded-full blur-[100px] opacity-20" />

      <div className="relative z-10 w-full max-w-lg">
        {/* Back link */}
        <Link href="/" className="text-slate-400 text-sm hover:text-white transition-colors mb-8 inline-block">
          ← Back to home
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2">
            Build Your{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Profile
            </span>
          </h1>
          <p className="text-slate-400">Fill in your details and we'll find your best scholarship matches.</p>
        </div>

        {/* Form Card */}
        <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6 backdrop-blur-sm">

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Arjun Sharma"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            />
          </div>

          {/* GPA */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              GPA <span className="text-slate-500 font-normal">(0–10 scale or 0–4, we auto-detect)</span>
            </label>
            <input
              type="number"
              name="gpa"
              required
              min="0"
              max="10"
              step="0.1"
              placeholder="e.g. 8.5 or 3.7"
              value={form.gpa}
              onChange={handleChange}
              className="w-full bg-white/8 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            />
          </div>

          {/* Family Income */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Annual Family Income <span className="text-slate-500 font-normal">(₹ per year)</span>
            </label>
            <select
              name="income"
              required
              value={form.income}
              onChange={handleChange}
              className="w-full bg-[#0a0f1e] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            >
              <option value="" disabled>Select income range</option>
              <option value="below1">Below ₹1 Lakh</option>
              <option value="1to3">₹1 – ₹3 Lakh</option>
              <option value="3to6">₹3 – ₹6 Lakh</option>
              <option value="6to10">₹6 – ₹10 Lakh</option>
              <option value="above10">Above ₹10 Lakh</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {['General', 'OBC', 'SC', 'ST', 'EWS', 'Other'].map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setForm({ ...form, category: cat })}
                  className={`py-2 px-3 rounded-xl text-sm font-medium border transition-all ${
                    form.category === cat
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Field of Study */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Field of Study</label>
            <select
              name="field"
              value={form.field}
              onChange={handleChange}
              className="w-full bg-[#0a0f1e] border border-white/15 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
            >
              {fields.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-bold text-lg hover:shadow-[0_0_40px_rgba(99,179,237,0.4)] transition-all duration-300 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing Profile...
              </span>
            ) : (
              'Find My Scholarships →'
            )}
          </button>
        </form>
      </div>
    </main>
  );
}
