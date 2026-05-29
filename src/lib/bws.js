// Pure, deterministic BWS set generation.
//
// generateBWSSets(criteriaList, setSize, minAppearances) => sets[]
//
// Guarantees (hard):
//   - Returns ceil(v * minAppearances / setSize) sets.
//   - Every criterion appears in at least minAppearances sets.
//   - Each set contains `setSize` DISTINCT criteria.
//   - Deterministic: identical inputs always produce identical output.
//
// Objective (soft): minimize pairwise co-occurrence ("no pair together more
// than twice"). NOTE: this cannot always be satisfied. For 6 criteria /
// setSize 4 / 5 sets, the 30 pair-slots over 15 distinct pairs would force
// every pair to occur exactly twice — a 2-(6,4,2) design, which does not exist
// (replication number 2·5/3 is non-integer). The minimum achievable maximum
// pair co-occurrence for that config is therefore 3. We treat "appears at least
// minAppearances" as a hard constraint and pair balance as a minimized
// objective, matching the spec's own "must" vs. "should" wording.
//
// Algorithm: greedy block construction. For each set, members are chosen one at
// a time by lowest cost, where cost = appearances·BIG + Σ(pairCount²). The huge
// appearance weight makes coverage dominate (yielding balanced, round-robin
// appearances), and the squared pair penalty spreads co-occurrence. Ties break
// to the lowest criterion index, which is what makes the result deterministic.

const APPEARANCE_WEIGHT = 1e6; // dominates any realistic squared-pair penalty

export function generateBWSSets(criteriaList, setSize, minAppearances) {
  const ids = criteriaList.map((c) => c.id);
  const v = ids.length;

  if (setSize < 2) throw new Error('setSize must be at least 2');
  if (setSize > v) {
    throw new Error(`setSize (${setSize}) cannot exceed number of criteria (${v})`);
  }
  if (minAppearances < 1) throw new Error('minAppearances must be at least 1');

  // Enough sets that every criterion can reach minAppearances.
  const numSets = Math.ceil((v * minAppearances) / setSize);

  const appearances = new Map(ids.map((id) => [id, 0]));
  const pairCounts = new Map();
  const pairKey = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`);
  const getPair = (a, b) => pairCounts.get(pairKey(a, b)) || 0;

  const sets = [];
  for (let s = 0; s < numSets; s++) {
    const chosen = [];
    while (chosen.length < setSize) {
      let best = null;
      let bestCost = Infinity;
      // Iterate in index order; strict `<` keeps the first (lowest-index)
      // candidate on ties, which makes the whole function deterministic.
      for (const id of ids) {
        if (chosen.includes(id)) continue;
        let pairCost = 0;
        for (const sel of chosen) {
          const c = getPair(id, sel);
          pairCost += c * c;
        }
        const cost = appearances.get(id) * APPEARANCE_WEIGHT + pairCost;
        if (cost < bestCost) {
          bestCost = cost;
          best = id;
        }
      }
      chosen.push(best);
      appearances.set(best, appearances.get(best) + 1);
    }

    for (let i = 0; i < chosen.length; i++) {
      for (let j = i + 1; j < chosen.length; j++) {
        const key = pairKey(chosen[i], chosen[j]);
        pairCounts.set(key, (pairCounts.get(key) || 0) + 1);
      }
    }
    sets.push({ set_id: `s${s + 1}`, criteria_ids: chosen });
  }

  return sets;
}
