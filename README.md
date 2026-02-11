# Enkel Pictionary-ordgenerator

En mycket enkel Pictionary-app byggd med Next.js (App Router) + TypeScript. Appen visar slumpmässiga svenska ord att rita. Den är designad för att deployas på Vercel utan databaser.

Funktioner
- En sida med knappar: Nytt ord, Kopiera ord, Visa/Dölj ord, Återställ lek
- Ord lagras lokalt i repot och blandas (inga upprepningar tills leken är slut)
- State sparas i `localStorage` så refresh behåller leken
- Mobilvänligt, stora knappar

Kör lokalt

1. Installera beroenden

```bash
npm install
```

2. Starta utveckling

```bash
npm run dev
```

Öppna http://localhost:3000

Deploya på Vercel

1. Gå till https://vercel.com och importera ditt Git-repo (eller anslut GitHub och välj repo)
2. Vercel upptäcker Next.js automatiskt. Build command: `npm run build`. Output directory: lämna tom.
3. Klicka Deploy.

Inga miljövariabler eller databaser behövs.
