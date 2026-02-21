import { scholarships } from '../../../lib/scholarships';

// Helper: normalize GPA to 0-10 scale
function normalizeGPA(gpa) {
  const g = parseFloat(gpa);
  // If GPA is 4 or below, treat as 4.0 scale and convert to 10.0
  if (g <= 4.0) return (g / 4.0) * 10;
  return g; // Already on 10 scale
}

// Helper: convert income string to a numeric tier (1 = lowest income, 5 = highest)
function incomeTier(income) {
  const map = { below1: 1, '1to3': 2, '3to6': 3, '6to10': 4, above10: 5 };
  return map[income] || 3;
}

// Core matching function — returns a score 0–100 for each scholarship
function scoreScholarship(profile, scholarship) {
  const gpa = normalizeGPA(profile.gpa);
  const income = incomeTier(profile.income);
  let score = 0;

  // --- GPA score (up to 40 points) ---
  // Reward higher GPAs proportionally
  const gpaScore = (gpa / 10) * 40;
  score += gpaScore;

  // --- Need-based bonus (up to 20 points) ---
  // Scholarships that prefer low income get boosted for low-income students
  if (scholarship.needBased) {
    const needScore = ((5 - income) / 4) * 20; // Lower income = higher score
    score += needScore;
  } else {
    // Non-need-based: income barely matters, give 10 points flat
    score += 10;
  }

  // --- Category match (up to 20 points) ---
  if (scholarship.categories.includes('All') || scholarship.categories.includes(profile.category)) {
    score += 20;
  } else {
    score += 5; // Small base score even if category doesn't match
  }

  // --- Field of study match (up to 20 points) ---
  if (scholarship.fields.includes('All') || scholarship.fields.includes(profile.field)) {
    score += 20;
  } else {
    score += 3; // Very small base
  }

  // --- GPA minimum gate ---
  // If student doesn't meet minimum GPA, cap the score heavily
  if (gpa < scholarship.minGPA) {
    score = score * 0.4; // Penalty for not meeting minimum
  }

  return Math.round(Math.min(score, 100)); // Cap at 100
}

// Priority label based on score
function getPriority(score) {
  if (score >= 75) return 'High Fit';
  if (score >= 50) return 'Medium Fit';
  return 'Stretch';
}

export async function POST(request) {
  const profile = await request.json();

  // Score each scholarship
  const matched = scholarships.map(s => ({
    ...s,
    matchScore: scoreScholarship(profile, s),
    priority: getPriority(scoreScholarship(profile, s)),
  }));

  // Sort descending by matchScore
  matched.sort((a, b) => b.matchScore - a.matchScore);

  return Response.json({ scholarships: matched });
}
