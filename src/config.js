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
  criteria: [
    { id: 'c1', label: 'Competitive Readiness' },
    { id: 'c2', label: 'Reps with the List' },
    { id: 'c3', label: 'Swinginess' },
    { id: 'c4', label: 'Logistics' },
    { id: 'c5', label: 'Enjoyment' },
    { id: 'c6', label: 'Table Presence' },
  ],
  bws: {
    set_size: 4,
    min_appearances: 3,
  },
};
