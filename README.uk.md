[English](README.md) · **Українська**

# Checkly

Мобільний Expo-застосунок (React Native + Web PWA) для щоденного обліку витрат за **скріншотами чеків**, розрахунку **безпечного ліміту на день**, **рейтингу закладів** та **окремого контролю підписок**.

**Живий застосунок:** [https://checkly-dun.vercel.app](https://checkly-dun.vercel.app)

---

## Основні можливості

- **ШІ-сканер скріншотів чеків** — завантажуй до 5 скріншотів оплат чи чеків (Monobank, Приват24, Сільпо, Varus, Steam, Glovo тощо) або роби фото. Gemini Vision автоматично витягує назву закладу, суму, валюту, дату, категорію та позиції чека, одразу показує інсайт щодо візитів за місяць і попереджає про дублікати за останні 24 години.
- **Безпечний ліміт на сьогодні** — автоматично розраховує, скільки можна комфортно витратити сьогодні з урахуванням місячного бюджету, обовʼязкових витрат, активних підписок і залишку днів місяця, разом із маркером темпу місяця на шкалі.
- **Стрічка витрат і рейтинг закладів** — щоденна стрічка з живим пошуком за закладом або товаром, фільтрацією за категоріями, графіком розподілу категорій і рейтингом закладів із порівнянням до минулого місяця.
- **Окремий облік підписок** — регулярні сервіси (ChatGPT, iCloud, Spotify, YouTube, Netflix, Megogo тощо) відокремлені від звичайних чеків, але автоматично враховуються під час розрахунку денного ліміту.
- **Фірмовий дизайн і мікро-анімації** — 30+ векторних SVG-логотипів популярних брендів із фірмовими градієнтними шапками чеків, шторки зі змахуванням униз, світла й темна теми та делікатні анімації піщинок на кожному екрані.
- **Акаунт і синхронізація** — реєстрація та вхід за email/паролем, персоналізація профілю (імʼя, прізвище, пошта, пароль, мова інтерфейсу) на базі Supabase PostgreSQL із Row-Level Security (RLS).
- **Двомовний інтерфейс (UA / EN)** — повна підтримка української (за замовчуванням) та англійської мов із привʼязкою до акаунта.

---

## Стек технологій

- **Mobile та Web PWA:** Expo SDK 58, React Native, Expo Router, чистий JavaScript (ES6+), `styled-components/native`, Redux Toolkit, `react-native-svg`, `expo-haptics`
- **База даних та авторизація:** Supabase (PostgreSQL, Auth, Row-Level Security)
- **Бекенд розпізнавання чеків:** Vercel Function (`api/parse-receipt.mjs`) на базі `@google/genai` (`gemini-3.5-flash-lite` як основна модель із резервною `gemini-3.5-flash`)

---

## Структура проєкту

```text
api/                  Vercel serverless-функція для ШІ-розпізнавання чеків
assets/               Іконка застосунку та favicon
public/               PWA manifest, service worker, іконки для iOS
scripts/              Локальний Node-сервер, що дублює /api/parse-receipt
src/
  app/                Екрани Expo Router ((auth)/welcome, (tabs)/home, spending, subscriptions, profile)
  components/         Модульні UI-компоненти, модалки, SVG-бренди та анімації
  features/           Redux Toolkit слайси й асинхронні thunks (auth, budget, theme, language)
  hooks/              Кастомні хуки (анімовані числа, змахування шторок, локалізація)
  services/           Клієнт Supabase, сервіс розпізнавання чеків, локальне сховище
  styles/             Світла й темна теми та модулі стилів екранів
  utils/              Математика бюджету, конвертація валют, дати, i18n, нормалізація закладів
```

---

## Змінні середовища

Скопіюй `.env.example` у `.env` і заповни власні ключі. **Ніколи не коміть `.env` у репозиторій.**

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
EXPO_PUBLIC_API_BASE_URL=

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

- `EXPO_PUBLIC_SUPABASE_URL` і `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — публічні клієнтські параметри Supabase Auth та PostgREST (доступ до даних обмежено політиками PostgreSQL RLS).
- `EXPO_PUBLIC_API_BASE_URL` — для локальної розробки вкажи `http://localhost:3001` (Expo Go на телефоні автоматично підставляє локальну IP-адресу ПК). На Vercel залиш порожнім, щоб PWA зверталась до `/api/parse-receipt` на тому ж домені.
- `GEMINI_API_KEY` — використовується лише на сервері всередині `api/parse-receipt.mjs` і ніколи не потрапляє у клієнтську збірку.

---

## Локальний запуск

1. Встанови залежності:
   ```bash
   npm install
   ```
2. Запусти локальний сервер розпізнавання скріншотів чеків (порт `3001`):
   ```bash
   npm run dev:api
   ```
3. В іншому терміналі запусти застосунок:
   - **Браузер / PWA:**
     ```bash
     npm run web
     ```
   - **iPhone / Android (через Expo Go в одній Wi-Fi мережі):**
     ```bash
     npm start
     ```

### Перевірка та збірка

```bash
npm run lint
npm run build:web
```

---

## Деплой на Vercel

1. Імпортуй репозиторій у Vercel (`vercel.json` уже налаштований: збирає `npx expo export --platform web` у `dist/` та підключає `api/parse-receipt.mjs`).
2. Додай змінні середовища у **Vercel Project Settings → Environment Variables**:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `GEMINI_API_KEY`
   - `GEMINI_MODEL` (`gemini-3.5-flash-lite`)
   - `EXPO_PUBLIC_API_BASE_URL` залиш незаповненою.
3. Відкрий посилання на iPhone у Safari → **Поділитися** → **На початковий екран**, щоб встановити застосунок як повноцінну PWA.
