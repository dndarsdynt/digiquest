# DigiQuest

Interactive educational web game teaching digital safety, cyberbullying prevention, anti-hoax habits, and digital ethics for 6th-grade students (content in Indonesian).

Live demo: [digiquest-mu.vercel.app](https://digiquest-mu.vercel.app)

## Tech Stack

- React 19, Vite 8, React Router 7
- Tailwind CSS 3, Framer Motion, Lucide React
- Offline support with `vite-plugin-pwa` and bundled Nunito font (`@fontsource/nunito`)
- Testing with Vitest and React Testing Library
- Client-side persistence using `localStorage` (no backend required)

## Key Features

- **30 scenario cases across 3 worlds:** Security, cyberbullying, and digital ethics scenarios with chat, social post, game chat, alert, Wi-Fi list, app permission, news article, and privacy toggle simulations.
- **Investigate mode:** Before answering, players tap suspicious parts of a simulated phone screen and get immediate feedback. Finding all warning signs with at most two wrong taps awards a Detective Bonus (+5 XP, once per mission).
- **Hands-on practice:** Interactive exercises for building strong passwords, choosing safe privacy toggles, and checking facts.
- **Progress, badges, and certificates:** XP and star progression, 9 unlockable badges, pre-test and post-test evaluations (`/evaluasi`), mini digital glossary (`/kamus`), and downloadable/printable PNG digital certificates.
- **Web Audio sound effects:** Synthesized sound effects and background music (`src/utils/sound.js`) with mute controls persisted locally.
- **Teacher and parent guide:** Built-in guide at `/panduan-guru`.
- **Offline PWA:** Assets and fonts are cached by a Service Worker for offline play.

## Privacy

DigiQuest does not ask for or store full names, phone numbers, addresses, or personal data. Player slots use anonymous labels, and all progress stays in the device's `localStorage` with local export/import support.

## Local Setup

```bash
npm install
npm run dev      # start development server
npm test         # run automated tests with Vitest
npm run build    # create production build in dist/
```

## Project Structure

- `src/data/` case scenarios (`securityCases.js`, `cyberbullyingCases.js`, `digitalEthicsCases.js`), badges, glossary, evaluation questions, and help topics
- `src/components/simulation/` reusable phone and web UI simulations plus `SimulationRenderer`
- `src/components/quiz/` interactive practice challenges
- `src/components/progress/` digital certificate modal
- `src/hooks/useProgress.js` multi-slot anonymous local profile and export/import logic
- `src/utils/xp.js` and `src/utils/sound.js` scoring rules and Web Audio synthesis
- `src/pages/TeacherGuide.jsx` teacher and parent guide (`/panduan-guru`)
- `/desain` component gallery (available in `DEV` mode only)

## License

MIT. See [LICENSE](./LICENSE).
