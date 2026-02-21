// Helper: normalize GPA to 0-10 scale
function normalizeGPA(gpa) {
  const g = parseFloat(gpa);
  if (g <= 4.0) return (g / 4.0) * 10;
  return g;
}

// Helper: income tier
function incomeTier(income) {
  const map = { below1: 1, '1to3': 2, '3to6': 3, '6to10': 4, above10: 5 };
  return map[income] || 3;
}

// Calculate an overall success probability score
function calcSuccessProbability(profile) {
  const gpa = normalizeGPA(profile.gpa);
  const income = incomeTier(profile.income);

  let score = 0;

  // GPA contribution (50%)
  score += (gpa / 10) * 50;

  // Income contribution (30%) — lower income = more need-based options = higher probability
  score += ((5 - income) / 4) * 30;

  // Category contribution (20%) — reserved categories have more options
  const categoryBonus = {
    SC: 20, ST: 20, OBC: 15, EWS: 18, General: 10, Other: 12,
  };
  score += categoryBonus[profile.category] || 10;

  return Math.round(Math.min(score, 98)); // cap at 98% — nobody's perfect
}

// Generate a gap analysis message based on profile
function generateGapAnalysis(profile) {
  const gpa = normalizeGPA(profile.gpa);
  const income = incomeTier(profile.income);

  if (gpa >= 8.5 && income <= 2) {
    return `${profile.name}, you have an exceptional profile! Your high GPA and financial background make you eligible for top national scholarships. Focus on applying early and writing compelling essays to maximize your chances.`;
  }

  if (gpa >= 7.5 && income <= 3) {
    return `You're in a strong position, ${profile.name}. Your GPA qualifies you for most merit scholarships. Targeting need-based scholarships alongside merit ones will significantly boost your success rate.`;
  }

  if (gpa >= 6.5) {
    return `You're close to unlocking top-tier scholarships, ${profile.name}. Improving your GPA by even 0.5 points could push you into the High Fit zone for several prestigious scholarships. In the meantime, field-specific scholarships in ${profile.field} are your best bet.`;
  }

  if (gpa < 6.5 && income <= 2) {
    return `${profile.name}, your financial profile makes you highly eligible for need-based scholarships even with a lower GPA. Focus on government and NGO scholarships — they prioritize income over grades.`;
  }

  return `${profile.name}, there are solid scholarship opportunities available for you. Applying to multiple scholarships and tailoring your applications will improve your overall success rate significantly.`;
}

// Generate personalized tips
function generateTips(profile) {
  const gpa = normalizeGPA(profile.gpa);
  const income = incomeTier(profile.income);
  const tips = [];

  if (gpa < 8) tips.push('Improve GPA to unlock merit-based scholarships');
  else tips.push('Maintain GPA — you qualify for top merit scholarships');

  if (income <= 2) tips.push('Apply to all need-based scholarships — you have a strong advantage');
  else tips.push('Strengthen your essays to stand out in merit-based selection');

  if (['SC', 'ST', 'OBC', 'EWS'].includes(profile.category)) {
    tips.push(`Reserved category advantage: Apply to ${profile.category}-specific scholarships first`);
  } else {
    tips.push('Apply to field-specific scholarships in ' + profile.field);
  }

  return tips;
}

export async function POST(request) {
  const profile = await request.json();

  const successProbability = calcSuccessProbability(profile);
  const gapAnalysis = generateGapAnalysis(profile);
  const tips = generateTips(profile);

  return Response.json({
    successProbability,
    gapAnalysis,
    tips,
  });
}
