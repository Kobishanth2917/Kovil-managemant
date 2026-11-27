# Koovil — Tamil Hindu Temple Website (Frontend Demo)

**Koovil (அருள்மிகு திருக்கோவில்)** is a serene, responsive Tamil Hindu temple web application designed with South Indian Agamic aesthetics, soft saffron/gold/cream tones, bilingual **Tamil & English** support, interactive Pooja booking and mock donation workflows, and role-based **Devotee**, **Priest**, and **Admin** dashboards.

> **Frontend-Only Demo**: This version runs entirely in the browser using mock data and `localStorage` persistence. No backend server, database, API keys, or real payment gateway are required.

---

## Features

- **Bilingual Support (`EN / தமிழ்`)**: Instant language toggle in the header and dashboards, persisted in `localStorage`.
- **Public Temple Website**:
  - **Home (`/`)**: Hero gopuram banner, Quick Actions, About Temple, Today's Pooja schedule, Upcoming Festivals (`Thai Pongal`, `Maha Shivaratri`, `Panguni Uthiram`, `Tamil New Year`), Pooja & Seva (`LKR`), Filterable Gallery with Lightbox, Announcements, Donation CTA, and Location/Directions.
  - **Dedicated Public Pages**: `/about`, `/pooja`, `/festivals`, `/gallery`, `/donations`, `/contact`.
- **Pooja Booking Flow**: Multi-step booking (`Select Pooja → Date → Time → Devotee Details → Review Booking → Confirmation`) with live status tracking (`Pending → Accepted → In Progress → Completed` / `Cancelled`).
- **Mock Donation Flow**: `Purpose → Amount (LKR) → Donor Details → Review → Mock Payment Screen → Confirmation Receipt`.
- **Role-Based Demo Dashboards**:
  - **Devotee (`/devotee/dashboard`)**: Upcoming bookings, booking status tracker (`/devotee/bookings/:id`), donation history, and profile editor.
  - **Priest (`/priest/dashboard`)**: Today's poojas, pending requests (`Accept` / `Reject`), chronological schedule (`Start Pooja` / `Complete Pooja` with priest notes), completed poojas, notifications, and profile. *(No admin permissions.)*
  - **Admin (`/admin/dashboard`)**: KPIs, visual status/donation charts, full CRUD (Add, Edit, Delete, Activate/Deactivate, View Details) across Poojas, Bookings, Festivals, Gallery, Announcements, Priests, Devotees, and Donations (+ CSV export & Reset Demo Data).

---

## Tech Stack

- **React 18**
- **Vite 7**
- **Tailwind CSS 3**
- **React Router 7**
- **Lucide React**

---

## Local Installation & Running

> The Vite React project is located in the `frontend/` directory (and is also packaged standalone if you open `frontend/` directly).

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Production Build

```bash
cd frontend
npm run build
```

This generates the production bundle inside `frontend/dist/`.

---

## Demo Login Credentials

Visit `/login` and enter any of the credentials below (or click a role card for one-click sign-in):

| Role | Email | Password | Dashboard Route |
| --- | --- | --- | --- |
| **Devotee** | `devotee@koovil.com` | `123456` | `/devotee/dashboard` |
| **Priest** | `priest@koovil.com` | `123456` | `/priest/dashboard` |
| **Admin** | `admin@koovil.com` | `123456` | `/admin/dashboard` |

---

## Upload to GitHub

From the project folder:

```bash
git init
git add .
git commit -m "Initial Koovil React Vite frontend for AWS Amplify"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Deploy to AWS Amplify Hosting

### 1. Connect Repository
1. Sign in to the **AWS Amplify Console** (`https://console.aws.amazon.com/amplify/`).
2. Click **Create new app** → **Host web app** → **GitHub**.
3. Select your repository and `main` branch.
4. Amplify detects `amplify.yml` automatically:
   - If you pushed the root folder containing `frontend/`, the root [amplify.yml](./amplify.yml) runs `cd frontend && npm ci`, `cd frontend && npm run build`, and publishes `frontend/dist`.
   - If you pushed only the `frontend/` folder as your repo root, [frontend/amplify.yml](./frontend/amplify.yml) runs `npm ci`, `npm run build`, and publishes `dist`.
5. No environment variables are required. Click **Save and deploy**.

### 2. Enable React Router SPA Routing (Important!)
To prevent `404` errors when directly opening or refreshing routes like `/about`, `/pooja`, `/login`, `/devotee/dashboard`, `/priest/dashboard`, or `/admin/dashboard`:

1. In the **AWS Amplify Console**, open your app.
2. Go to **Hosting** → **Rewrites and redirects**.
3. Click **Edit** (or **Manage redirects**) and add this **200 (Rewrite)** rule (also saved in [frontend/amplify-rewrites.json](./frontend/amplify-rewrites.json)):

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

4. Click **Save**. Direct route loads and browser refreshes on every route will now serve `index.html` cleanly.
