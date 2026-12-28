**English** · [Українська](README.uk.md)

# Checkly

A mobile-first Expo (React Native + Web PWA) expense tracker designed around **screenshot receipt scanning**, a **daily safe-to-spend limit**, **merchant spending rankings**, and **separate recurring subscription tracking**.

**Live App:** [https://checkly-dun.vercel.app](https://checkly-dun.vercel.app)

---

## Key Features

- **AI Screenshot Receipt Scanner** — Upload up to 5 banking/store screenshots (Monobank, Privat24, Silpo, Varus, Steam, Glovo, etc.) or snap a photo. Gemini Vision extracts merchant name, amount, currency, date, category, and line items, while showing an instant visit/spending insight for that merchant and flagging 24h duplicates.
- **Safe-to-Spend Daily Limit** — Automatically calculates how much you can safely spend today based on monthly budget, fixed expenses, active subscriptions, and remaining days in the month, complete with a month-pace progress bar.
- **Spending Feed & Top Places** — Filterable daily feed with live search by place or line item, stacked category breakdown chart, and expandable merchant ranking comparing spending vs. the previous month.
- **Dedicated Subscriptions Manager** — Keep recurring services (ChatGPT, iCloud, Spotify, YouTube, Netflix, Megogo, etc.) separate from daily receipts while automatically factoring them into your daily budget.
- **Brand Identity & Motion System** — 30+ vector brand SVG icons with branded 3-stop gradient receipt headers, interactive swipe-down bottom sheets, Light & Dark themes, and subtle sand-particle micro-interactions across all screens.
- **Account Sync & Personalization** — Email/password authentication and profile settings (name, email, password, language preference) backed by Supabase PostgreSQL with Row-Level Security (RLS).
- **Bilingual UI (UA / EN)** — Full Ukrainian (default) and English localization synced to the user's account.

---

## Tech Stack

- **Mobile & Web PWA:** Expo SDK 58, React Native, Expo Router, pure JavaScript (ES6+), `styled-components/native`, Redux Toolkit, `react-native-svg`, `expo-haptics`
- **Database & Auth:** Supabase (PostgreSQL, Auth, Row-Level Security)
- **AI Parsing Backend:** Vercel Function (`api/parse-receipt.mjs`) powered by `@google/genai` (`gemini-3.5-flash-lite` primary with `gemini-3.5-flash` fallback)

---

## Project Structure

```text
api/                  Vercel serverless function for AI receipt parsing
assets/               App icon and favicon assets
public/               PWA manifest, service worker, Apple touch icons
scripts/              Local Node dev server mirroring /api/parse-receipt
src/
  app/                Expo Router screens ((auth)/welcome, (tabs)/home, spending, subscriptions, profile)
  components/         Modular UI, modals, SVG brand icons, and particle motion components
  features/           Redux Toolkit slices and async thunks (auth, budget, theme, language)
  hooks/              Custom hooks (animated numbers, swipe-to-dismiss sheets, translations)
  services/           Supabase client, receipt parser API client, persistent storage
  styles/             Light/Dark themes and per-screen styled-components modules
  utils/              Budget math, currency conversion, date formatting, i18n, merchant normalization
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in your own credentials. **Never commit `.env` to version control.**

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
EXPO_PUBLIC_API_BASE_URL=

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

- `EXPO_PUBLIC_SUPABASE_URL` & `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Public client credentials for Supabase Auth & PostgREST (protected by PostgreSQL RLS policies).
- `EXPO_PUBLIC_API_BASE_URL` — For local development, set to `http://localhost:3001` (Expo Go on a phone automatically resolves your PC's LAN IP). Leave empty on Vercel so the PWA calls same-origin `/api/parse-receipt`.
- `GEMINI_API_KEY` — Server-side only; used exclusively inside `api/parse-receipt.mjs` and never bundled into the client.

---

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local receipt-parsing API server (port `3001`):
   ```bash
   npm run dev:api
   ```
3. In a second terminal, start the app:
   - **Web / PWA:**
     ```bash
     npm run web
     ```
   - **iPhone / Android (Expo Go on the same Wi-Fi):**
     ```bash
     npm start
     ```

### Verification & Build

```bash
npm run lint
npm run build:web
```

---

## Deploying to Vercel

1. Import this repository into Vercel (`vercel.json` is preconfigured to build `npx expo export --platform web` into `dist/` and expose `api/parse-receipt.mjs`).
2. Add the environment variables in **Vercel Project Settings → Environment Variables**:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL` (`gemini-3.5-flash-lite`)
   - Leave `EXPO_PUBLIC_API_BASE_URL` unset.
3. Open your live deployment URL in Safari on iPhone → **Share** → **Add to Home Screen** to install as a standalone PWA.
