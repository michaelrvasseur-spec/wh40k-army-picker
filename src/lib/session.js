import { generateBWSSets } from './bws';

// Builds a fresh, empty session for a given config. BWS sets are generated once
// at session start and stored in session.bws_sets (per spec). The session holds
// only what the user does — it carries no logic and no criterion labels.
export function createSession(config) {
  const sets = generateBWSSets(
    config.criteria,
    config.bws.set_size,
    config.bws.min_appearances,
  );

  const assignments = {};
  config.criteria.forEach((c) => {
    assignments[c.id] = null;
  });

  const bws_responses = {};
  sets.forEach((s) => {
    bws_responses[s.set_id] = { most: null, least: null };
  });

  return {
    army_names: config.armies.labels.map(() => ''),
    assignments,
    bws_sets: sets,
    bws_responses,
  };
}
