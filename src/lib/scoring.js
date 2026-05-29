// Pure scoring logic. No side effects. Takes (config, session) only and knows
// criteria solely by their IDs — never their labels or the army names.
//
// Both functions generalize to any number of armies (config.armies.count) and
// any number of criteria (config.criteria.length); nothing assumes 2 or 6.

// Step 1 — derive normalized weights from BWS responses.
// For each criterion: (# chosen "most") − (# chosen "least"). Shift so the
// lowest score is 0, then normalize to sum 1.0. A total tie (e.g. no responses)
// distributes weight equally.
export function deriveWeights(config, session) {
  const ids = config.criteria.map((c) => c.id);
  const raw = new Map(ids.map((id) => [id, 0]));

  for (const setId of Object.keys(session.bws_responses)) {
    const r = session.bws_responses[setId];
    if (!r) continue;
    if (r.most != null && raw.has(r.most)) raw.set(r.most, raw.get(r.most) + 1);
    if (r.least != null && raw.has(r.least)) raw.set(r.least, raw.get(r.least) - 1);
  }

  const rawVals = ids.map((id) => raw.get(id));
  const min = Math.min(...rawVals);
  const shifted = rawVals.map((value) => value - min);
  const total = shifted.reduce((a, b) => a + b, 0);

  const weights = {};
  if (total === 0) {
    const equal = 1 / ids.length;
    ids.forEach((id) => {
      weights[id] = equal;
    });
  } else {
    ids.forEach((id, i) => {
      weights[id] = shifted[i] / total;
    });
  }
  return weights;
}

// Steps 2–4 — score armies, find the winner, detect tension.
export function calculateResult(config, session) {
  const ids = config.criteria.map((c) => c.id);
  const armyCount = config.armies.count;
  const weights = deriveWeights(config, session);

  // Step 2 & 3 — winning army scores 1 per criterion, weighted and summed.
  const totals = new Array(armyCount).fill(0);
  for (const id of ids) {
    const winningArmy = session.assignments[id];
    if (winningArmy == null) continue;
    totals[winningArmy] += weights[id];
  }
  // Weighted totals sum to 1.0; present as 0–100 points.
  const scores = totals.map((t) => Math.round(t * 100));

  // Winner = highest weighted total (lowest index on a tie).
  let winnerIndex = 0;
  for (let i = 1; i < totals.length; i++) {
    if (totals[i] > totals[winnerIndex]) winnerIndex = i;
  }

  // Criteria ranked by weight, highest first (stable on ties via config order).
  const criteriaRanked = [...ids].sort((a, b) => {
    const diff = weights[b] - weights[a];
    if (diff !== 0) return diff;
    return ids.indexOf(a) - ids.indexOf(b);
  });

  // Step 4 — tension: highest-weighted criterion won by a NON-winning army.
  let tensionCriterion = null;
  let tensionWeight = -Infinity;
  for (const id of ids) {
    const winningArmy = session.assignments[id];
    if (winningArmy == null || winningArmy === winnerIndex) continue;
    if (weights[id] > tensionWeight) {
      tensionWeight = weights[id];
      tensionCriterion = id;
    }
  }

  return {
    winner_index: winnerIndex,
    scores,
    weights,
    criteria_ranked: criteriaRanked,
    tension_criterion: tensionCriterion,
  };
}
