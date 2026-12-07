# KALLAN & POLICE (കള്ളനും പോലീസും)

A modern, card-based web application for the traditional Indian group party game **Kallan & Police** — built for both **Mobile** and **Computer (Desktop/Laptop)**, supporting **Pass & Play with Friends** as well as **Play vs Computer**.

> *"Think Smart. Find the Kallan. Win the Game."*

---

## Features

- **Authentic Character Rules**: Supports **4+ players** — **Raja (2000)**, **Manthri (500)**, **Police (100)**, and **Kallan (0)** for 4 players, adding **Rani (1000)** at 5 players, and **Badan (200)** for 6+ players (with no upper player limit).
- **Private Pass-and-Play Card Reveals**: Face-down playing cards with smooth 3D flip animations, strict role privacy between players, and handoff prompts.
- **Dramatic Police Reveal & Investigation**: Dedicated Police turn reveal, suspect selection with self-selection protection, and accusation confirmation dialog.
- **Dynamic Police & Kallan Scoring**: If the Police catches the Kallan, Police earns 100 points and Kallan gets 0; if the Police guesses wrong, the Police's 100 points go to the Kallan. Points are calculated once per round and guarded against double-clicks or refreshes.
- **Live Leaderboard & Round History**: Ranked standings highlighting the leader, expandable per-player score history, and complete round-by-round investigation logs.
- **Unlimited Rounds & Grand Finale**: Play as many rounds as you want, then end the game to celebrate the overall winner and start again with the same or new players.
- **Play with Friends or vs Computer**: Play pass-and-play with friends on one phone/tablet/computer, or play solo against Computer opponents on either mobile or desktop.
- **Responsive Playing-Card UI**: Crafted with deep royal navy felt, gold accents, cream playing cards, and custom SVG character artwork for mobile, tablet, and desktop.

---

## Technologies Used

- **React 19** (Hooks for state management)
- **Vite 6** (Fast dev server & optimized production bundler)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (Icons)
- **Web Storage API (`localStorage`)** (Zero-backend persistence)

---

## Installation & Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (typically `http://localhost:5173`).

3. **Run automated game logic tests:**
   ```bash
   npm test
   ```

---

## Building for Production

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Deploying to Vercel

This project is 100% frontend-only with no backend or paid API requirements, and includes a `vercel.json` configuration for free Vercel hosting:

1. Push the repository to GitHub, GitLab, or Bitbucket (or install the Vercel CLI).
2. Import the project in [Vercel](https://vercel.com/new).
3. Vercel automatically detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
