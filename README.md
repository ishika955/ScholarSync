# ScholarSync — Hackathon Checkpoint 1

> AI-Powered Scholarship Discovery Platform

---

## ⚡ QUICK START (5 minutes)

### Step 1 — Prerequisites
Make sure you have **Node.js 18+** installed.
Check by running: `node -v`

If not installed → download from: https://nodejs.org/en/download

---

### Step 2 — Create a new Next.js project

Open your terminal and run:

```bash
npx create-next-app@14 scholarsync --js --tailwind --eslint --app --no-src-dir --no-import-alias
cd scholarsync
```

When prompted, select:
- JavaScript: ✅ Yes
- Tailwind CSS: ✅ Yes
- App Router: ✅ Yes

---

### Step 3 — Replace files

After running create-next-app, **delete these files** (they are auto-generated and we replace them):
- `app/page.js`
- `app/globals.css`
- `app/layout.js`

Then copy-paste ALL the files from this project into the folder, following this structure:

```
scholarsync/
├── app/
│   ├── layout.js             ← REPLACE
│   ├── page.js               ← REPLACE
│   ├── globals.css           ← REPLACE
│   ├── form/
│   │   └── page.js           ← CREATE THIS FOLDER + FILE
│   ├── results/
│   │   └── page.js           ← CREATE THIS FOLDER + FILE
│   └── api/
│       ├── match/
│       │   └── route.js      ← CREATE
│       └── insights/
│           └── route.js      ← CREATE
├── components/
│   ├── ScholarshipCard.js    ← CREATE THIS FOLDER + FILE
│   └── ScoreMeter.js         ← CREATE
├── lib/
│   └── scholarships.js       ← CREATE THIS FOLDER + FILE
├── tailwind.config.js        ← REPLACE
├── postcss.config.js         ← REPLACE
└── next.config.js            ← REPLACE
```

---

### Step 4 — Install & Run

```bash
npm install
npm run dev
```

Open your browser → **http://localhost:3000**

That's it! 🎉

---

## 🗂️ FILE STRUCTURE EXPLAINED

| File | What it does |
|------|-------------|
| `app/page.js` | Landing page with hero, stats, features |
| `app/form/page.js` | Student profile form |
| `app/results/page.js` | Results dashboard |
| `app/api/match/route.js` | Backend: scores scholarships against profile |
| `app/api/insights/route.js` | Backend: generates AI gap analysis + success score |
| `lib/scholarships.js` | Local dataset of 8 scholarships |
| `components/ScholarshipCard.js` | Card UI for each scholarship |
| `components/ScoreMeter.js` | Circular score ring graphic |

---

## 🎯 HOW THE MATCHING LOGIC WORKS

When a student submits their profile, the app calls `/api/match` which:

1. **Normalizes GPA** — converts 4.0 scale to 10.0 scale automatically
2. **Scores each scholarship** out of 100 using 4 factors:
   - GPA score (up to 40 pts)
   - Income/need score (up to 20 pts)
   - Category match (up to 20 pts)
   - Field of study match (up to 20 pts)
3. **Applies a GPA gate** — if student is below minimum GPA, score is reduced 60%
4. **Sorts descending** — highest match shown first
5. Labels each as: **High Fit** (75+), **Medium Fit** (50-74), or **Stretch** (<50)

Then `/api/insights` generates:
- Success probability (0–98%)
- Personalized gap analysis message
- 3 actionable tips

---

## 🎤 HACKATHON DEMO SCRIPT

### What to click (in order):
1. Open **http://localhost:3000** — show the landing page
2. Click **"Start Matching"**
3. Fill in a strong profile:
   - Name: Your name
   - GPA: **8.7**
   - Income: **₹1–₹3 Lakh**
   - Category: **OBC**
   - Field: **Computer Science**
4. Click **"Find My Scholarships"**
5. Watch the loading animation → results appear
6. Point out: **Top Matches section**, **AI Gap Analysis**, **Success Score**

---

### What to say to judges:

**Opening:**
> "ScholarSync is an AI-powered scholarship discovery engine. Students waste hours applying to scholarships they don't qualify for. We fix that."

**On the matching algorithm:**
> "Our backend API scores each scholarship across four dimensions — academic merit, financial need, category eligibility, and field alignment. The scores are calculated in real-time using our matching engine."

**On the AI insights:**
> "The Gap Analysis is generated dynamically based on the student's profile. It tells you exactly what's holding you back and what to improve — like a smart advisor."

**On the tech stack:**
> "We're running Next.js 14 with App Router, a lightweight API backend, and a rule-based matching system. No database needed — it's fast, reliable, and runs completely offline after install."

**Closing:**
> "For Checkpoint 2, we plan to integrate real scholarship databases via scraping and optionally plug in Claude AI for richer, conversational insights."

---

### Power tip for judges:
Show two different profiles back to back:
- Profile 1: High GPA (9.2), low income, SC category → High scores everywhere
- Profile 2: Low GPA (5.5), high income, General → Lower scores + different recommendations

This demonstrates the matching engine works intelligently!

---

## 🔧 TROUBLESHOOTING

**Port 3000 already in use:**
```bash
npm run dev -- -p 3001
```
Then visit http://localhost:3001

**Module not found errors:**
```bash
rm -rf node_modules .next
npm install
npm run dev
```

**Tailwind not applying styles:**
Make sure `tailwind.config.js` has the correct content paths:
```js
content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}']
```

---

## ✅ CHECKLIST BEFORE DEMO

- [ ] `npm run dev` runs without errors
- [ ] Landing page loads at localhost:3000
- [ ] Form submits and navigates to results
- [ ] Results show scholarship cards with match %
- [ ] AI Gap Analysis box shows personalized text
- [ ] Success score ring shows %
- [ ] Top 3 scholarships are highlighted with rank badges
- [ ] Apply buttons are visible (dummy links)

---

Good luck at the hackathon! 🚀
