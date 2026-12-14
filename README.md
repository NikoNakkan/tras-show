# «ΤΡΑΣ ΣΟΟΥ»

A Greek trash-TV team quiz for a party (~15 minutes). One shared **studio screen** (TV or
laptop) shows the show; the host runs everything from the **Ρεζί** on a phone and taps
the points. Players need nothing: they shout their answers.

- Studio screen: https://nikonakkan.github.io/tras-show/ (click once to turn on sound)
- Ρεζί (host): https://nikonakkan.github.io/tras-show/rezi.html (PIN; the hash is in `src/config.ts`)

## Run of show

| Segment | Questions | Points (host taps them) |
|---|---|---|
| Συμπλήρωσε τη φράση | 6 (start of a famous line → optional 4 endings → reveal) | 2 per correct |
| Μονομαχία 1 | 3 (one player per team, first correct shout) | +5 to the winner |
| Πολλαπλή επιλογή | 6 | 2 per correct |
| Μονομαχία 2 | 3 | +5 to the winner |
| Βάλε στη σειρά | 5 (four shows, oldest → newest) | 1 per position, +2 perfect |
| Τελικό σκορ | winner, confetti | |

Teams alternate; "↔ Κλέψιμο" passes a question to the other team. «🎬 Ξεκίνα» in the Ρεζί
draws a fresh set of questions and resets the scores.

## Content

- Question banks: `src/show/bank/` (`finish.ts`, `choice.ts`, `order.ts`).
- Research with sources and confidence: `research/` (made with web research; only
  high-confidence multiple-choice questions are used, and lines that insult named people,
  are disputed, or are about someone's looks were left out).
- `choice.ts` is generated from `research/multiple-choice.md`.

## Develop

```bash
npm install
npm run dev
npm run check
```

Live state lives in Firebase Realtime Database under `/show` (rules: `database.rules.json`;
publish them in the Firebase console). The sounds are synthesized, so there are no audio files.
The Halloween hunt that used to live here is in git history.
