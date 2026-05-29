# 40K Event Army Picker

A single-page React app for competitive Warhammer 40K players deciding which of
two armies to bring to an event. The user judges both armies across six criteria,
then a best–worst scaling (BWS) exercise surfaces how they actually weight those
criteria. The output is a weighted scorecard showing which army wins and why.

**Pass 1** built the full six-screen flow end to end with the pure BWS/scoring
logic. **Pass 2** applies the visual design — a Mechanicus-inspired data-slate
(crimson + brass + parchment on forge-dark; Cinzel / Share Tech Mono / IM Fell
English) with document-stamp headers, Roman-numeral rites, cog motifs, and
outputs framed as decrees. The shared design system lives in `src/mech.jsx`;
flow, logic, and component structure are unchanged from Pass 1 — styling only.

## Run

```bash
npm install
npm run dev      # start the app (Vite)
npm test         # run the pure-function test suite (Vitest)
npm run build    # production build (deploy target: Vercel)
```

## Architecture

- **Config / session are fully decoupled.** `src/config.js` is the single
  hardcoded config object and drives all logic. The session (`src/lib/session.js`)
  stores only what the user did.
- **Logic is pure and ID-only.** `generateBWSSets` (`src/lib/bws.js`) and
  `calculateResult` (`src/lib/scoring.js`) are pure, deterministic functions that
  know criteria only by ID — never by label or army name. Nothing assumes 2
  armies or 6 criteria; both scale from config.
- **Screen state** is plain `useState` at the app level (`src/App.jsx`); no router.
- Criterion **label swaps** on the confirmation screen change labels only. IDs —
  which all logic keys on — never change.

## Two deliberate decisions worth flagging

1. **BWS pair constraint is mathematically infeasible as specified.** For 6
   criteria / set_size 4 / 5 sets, the sets contain 30 pair-slots across 15
   distinct pairs, so "no pair more than twice" would require every pair to occur
   *exactly* twice — a 2-(6,4,2) combinatorial design, which does not exist (its
   replication number 2·5/3 is not an integer). The minimum achievable maximum
   pair co-occurrence for this config is **3**. We therefore treat **"appears ≥
   min_appearances" as a hard guarantee** and **pairwise co-occurrence as a
   minimized objective** (matching the spec's "must" vs. "should" wording). The
   generator provably hits the optimum (max pair = 3). See `src/lib/bws.js`.

2. **Weight normalization shifts before normalizing.** Raw BWS scores
   (most − least) can be negative, so we shift the lowest score to 0 before
   normalizing to sum 1.0. A consequence is that the single lowest-ranked
   criterion receives weight 0. A total tie (e.g. no responses) distributes weight
   equally. See `deriveWeights` in `src/lib/scoring.js`.
