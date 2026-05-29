// Hardcoded config object (Pass 1 — no config editor).
//
// Config drives ALL logic. It is fully decoupled from session state: logic
// functions (generateBWSSets, calculateResult) know only criterion IDs and
// counts, never the labels or army names. Changing `armies.count` or the length
// of `criteria` must require no changes to any logic function.
export const config = {
  id: 'wh40k-event-v1',
  title: '40K Event Army Picker',
  armies: {
    count: 2,
    labels: ['Army A', 'Army B'],
  },
  // `desc` is presentational only (shown on the criteria + adjudication screens).
  // Logic keys on `id`, never on label or desc.
  criteria: [
    { id: 'c1', label: 'Competitive Readiness', desc: 'How tuned and tournament-ready the list is — built to win games against the field.' },
    { id: 'c2', label: 'Reps with the List', desc: "How many games you've logged with it. Muscle memory holds up under pressure." },
    { id: 'c3', label: 'Swinginess', desc: 'How high-variance it plays — feast-or-famine swings versus dependable grind.' },
    { id: 'c4', label: 'Logistics', desc: 'Transport, assembly, paint status — how much hassle it is to actually field.' },
    { id: 'c5', label: 'Enjoyment', desc: 'How much fun it is to pilot across a long, draining event.' },
    { id: 'c6', label: 'Table Presence', desc: 'How the army commands the table — spectacle, intimidation, presence.' },
  ],
  bws: {
    set_size: 4,
    min_appearances: 3,
  },
};
