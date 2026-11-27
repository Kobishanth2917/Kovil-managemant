# Koovil — Tamil Hindu Temple Website (AWS Amplify Ready)

**Koovil (அருள்மிகு திருக்கோவில்)** is a complete, frontend-only React + Vite + Tailwind CSS application with Tamil & English support, Pooja booking flow, Mock Donation flow, and role-based Devotee, Priest, and Admin dashboards.

> **Frontend-Only Demo**: Uses local mock data and browser `localStorage` only. No backend, database, API keys, or real payment gateway required.

---

## Features

- Bilingual **English & Tamil** (`EN / தமிழ்`) toggle persisted in `localStorage`
- Public pages: Home (`/`), About (`/about`), Pooja & Seva (`/pooja`), Festivals (`/festivals`), Gallery (`/gallery`), Donations (`/donations`), Contact (`/contact`)
- Multi-step Pooja Booking flow with status stepper (`Pending → Accepted → In Progress → Completed` / `Cancelled`)
- Multi-step Mock Donation flow (`Purpose → Amount → Details → Review → Mock Payment → Receipt`)
- Role-based Demo Auth (`/login`, `/register`) & dedicated Devotee, Priest, and Admin dashboards

---

## Tech Stack

- React 18
- Vite 7
- Tailwind CSS 3
- React Router 7
- Lucide React

---

## Local Installation

```bash
npm install
npm run dev
```

Open `http://localhost:5173/`.

### Production Build

```bash
npm run build
```

Generates the static bundle in `dist/`.

---

## Demo Login Credentials (`/login`)

| Role | Email | Password | Redirects To |
| --- | --- | --- | --- |
| **Devotee** | `devotee@koovil.com` | `123456` | `/devotee/dashboard` |
| **Priest** | `priest@koovil.com` | `123456` | `/priest/dashboard` |
| **Admin** | `admin@koovil.com` | `123456` | `/admin/dashboard` |

---

## Upload to GitHub

```bash
git init
git add .
git commit -m "Koovil React Vite app for AWS Amplify Hosting"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Deploy to AWS Amplify Hosting

1. Open **AWS Amplify Console** → **Create new app** → **Host web app** → **GitHub**.
2. Choose your repository and `main` branch. Amplify automatically uses `amplify.yml` (`npm ci`, `npm run build`, artifact directory `dist`).
3. No environment variables are needed. Deploy the app.
4. **Configure SPA Routing (Required for React Router)**:
   - Open your Amplify app → **Hosting** → **Rewrites and redirects** → **Edit** (JSON editor).
   - Paste the contents of `amplify-rewrites.json`:

```json
[
  {
    "source": "</^[^.]+$|\\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json|webp)$)([^.]+$)/>",
    "status": "200",
    "target": "/index.html",
    "condition": null
  }
]
```

   - Save changes. Direct navigation and browser refresh on `/about`, `/pooja`, `/festivals`, `/gallery`, `/donations`, `/login`, `/devotee/dashboard`, `/priest/dashboard`, and `/admin/dashboard` will work without 404 errors.
