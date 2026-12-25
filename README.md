# Mohd Abdullah Khan — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite and custom CSS. The page presents applied research first, followed by seven selected projects in a deliberate order.

## Featured order

1. Research: AI-Based Anomaly Detection in Open-RAN Networks
2. PulseWire — AI-powered news platform
3. TechQuiz AI — full-stack AI assessment platform
4. Rate Limiter API Gateway
5. AnswerGate — RAG system
6. Energy Market Intelligence & Forecasting
7. Blockchain-Based EHR Agentic AI — team project; links to my specific pull request
8. URL Shortener & Analytics

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Add your profile photo

1. Put your portrait inside the `public` folder.
2. Name it `profile.jpg`.
3. The portfolio will display it automatically.

Expected path: `public/profile.jpg`.

## Update personal links

Open `src/main.tsx` and update the `profileLinks` object near the top:

- `linkedin`: confirm the profile URL.
- `leetcode`: add your exact LeetCode profile URL.
- `gfg`: confirm your GeeksforGeeks profile URL.
- `email`: add your professional email address.

GitHub is set to `https://github.com/Mohd-Abd-Khan`.

## Project links

Repository and demo links are attached directly to their respective project cards in `src/main.tsx`. The TechQuiz AI demo URL uses the `.vercel.app` address listed in that repository's GitHub About section.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in the `dist` folder and can be deployed with Vercel, Netlify or another static hosting provider.
