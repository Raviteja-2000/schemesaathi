# SchemeSaathi — Multilingual Indian Government Welfare Scheme Discovery

**SchemeSaathi** is a civic-friendly, mobile-first web application that helps citizens discover, run preliminary eligibility checks for, and prepare applications for Indian Central and State government welfare schemes in **Telugu (తెలుగు)**, **Hindi (हिन्दी)**, and **English**.

> **Disclaimer:** *Preliminary guidance only. Final eligibility is determined by the relevant government authority.*

It is engineered for **zero-secret-key startup**: every core feature—multilingual UI, voice assistant, 18-scheme catalog, 5-step eligibility checker, scheme detail modal, and `localStorage`-backed document readiness checklists—runs locally in the browser with no `.env` file or API keys required.

---

## Quick Start with Docker (Single Command)

```bash
docker compose up --build
```

Once built, open **`http://localhost:3000`** in your browser. No `.env` file or external API keys are needed. The Express production server explicitly listens on port `3000`.

To stop the container:

```bash
docker compose down
```

---

## Local Development & Testing

```bash
npm install
npm run dev
```

Open **`http://localhost:3000`**.

To run type-checking, automated integration tests, and production build:

```bash
npm run lint
npm test
npm run build
npm start
```

---

## Key Features

1. **Voice Assistant (`te-IN`, `hi-IN`, `en-IN`)**
   - Uses the browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition` and `speechSynthesis`) for voice input and spoken scheme suggestions.
   - Gracefully handles unsupported browsers, denied microphone permissions, audio capture errors, and unavailable speech synthesis, with a fallback text query bar and sample prompts in Telugu, Hindi, and English.
   - Displays a non-blocking `"API key not set — running in offline/demo mode"` status notice.

2. **Scheme Discovery (18 Official Schemes)**
   - Covers all 6 core categories: **Farmer**, **Student**, **Women**, **Pension**, **Employment**, and **Healthcare** (3 schemes per category).
   - Instant keyword search across English, Telugu, and Hindi scripts alongside category and government-level filters.

3. **Preliminary Eligibility Checker**
   - 5-step guided questionnaire covering occupation/category, age group, annual household income bracket, gender, and rural/urban residence.
   - Computes illustrative scheme matches dynamically with match reasons, clear distinction from verified scheme data, and one-click reset/refine controls.

4. **Verified Scheme Information Modal**
   - Displays **Benefits**, **Official Eligibility Criteria**, **Required Documents**, **Step-by-Step Application Guidance**, optional audio read-aloud, and direct **Official Portal** links (`rel="noopener noreferrer"`).

5. **Full Multilingual Interface (తెలుగు | हिन्दी | English)**
   - Persistent top-bar language switcher dynamically translates navigation, hero copy, category labels, eligibility prompts, voice assistant responses, and all 18 schemes without page refresh.

6. **Saved Schemes & Document Readiness**
   - Bookmark schemes from any view (persisted in `localStorage`).
   - Dedicated **Saved Schemes** tab with step-by-step application guidance and an interactive **document readiness checklist** per scheme persisted in `localStorage`.

---

## Repository Structure

```text
├── Dockerfile              # Multi-stage production container (exposes port 3000)
├── docker-compose.yml      # Single-command compose config mapping 3000:3000
├── .env.example            # Optional environment template (no secrets required)
├── .gitignore              # Standard Node/Vite exclusions
├── index.html              # Multilingual font imports (Telugu, Devanagari, Latin)
├── package.json            # Scripts (dev, build, start, lint, test)
├── server.ts               # Express server serving production dist/ on port 3000
├── vitest.config.ts        # Jsdom test environment configuration
├── public/                 # Static assets (including downloadable source ZIP)
├── src/
│   ├── App.tsx             # Root application & localStorage persistence
│   ├── components/         # Modular UI components (Header, Voice, Discovery, Eligibility, Saved, Modal)
│   ├── data/               # 18-scheme dataset & Telugu/Hindi/English translations
│   ├── types/              # TypeScript interfaces
│   └── utils/              # Eligibility matcher, voice query engine & Web Speech wrappers
└── tests/
    └── app.test.tsx        # Automated Vitest + React Testing Library test suite
```
