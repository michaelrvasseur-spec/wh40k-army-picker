import { describe, it, expect } from 'vitest';
import { generateBWSSets } from './bws';

const makeCriteria = (n) =>
  Array.from({ length: n }, (_, i) => ({ id: `c${i + 1}`, label: `Criterion ${i + 1}` }));

// Counts how often each pair of criteria appears together across all sets.
function pairCoOccurrence(sets) {
  const counts = new Map();
  for (const set of sets) {
    const ids = set.criteria_ids;
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const key = [ids[i], ids[j]].sort().join('|');
        counts.set(key, (counts.get(key) || 0) + 1);
      }
    }
  }
  return counts;
}

function appearanceCounts(sets, criteria) {
  const counts = new Map(criteria.map((c) => [c.id, 0]));
  for (const set of sets) {
    for (const id of set.criteria_ids) counts.set(id, counts.get(id) + 1);
  }
  return counts;
}

describe('generateBWSSets — canonical 6 criteria / size 4 / min 3', () => {
  const criteria = makeCriteria(6);
  const sets = generateBWSSets(criteria, 4, 3);

  it('produces exactly 5 sets', () => {
    expect(sets).toHaveLength(5);
  });

  it('gives every set a unique id and exactly 4 distinct criteria', () => {
    const ids = sets.map((s) => s.set_id);
    expect(new Set(ids).size).toBe(5);
    for (const set of sets) {
      expect(set.criteria_ids).toHaveLength(4);
      expect(new Set(set.criteria_ids).size).toBe(4);
    }
  });

  it('has every criterion appear at least 3 times (hard constraint)', () => {
    const counts = appearanceCounts(sets, criteria);
    for (const c of criteria) {
      expect(counts.get(c.id)).toBeGreaterThanOrEqual(3);
    }
  });

  it('minimizes pair co-occurrence to the achievable optimum (max 3)', () => {
    // A max of 2 is mathematically impossible here (no 2-(6,4,2) design exists);
    // 3 is the proven minimum. This guards against regressions above it.
    const max = Math.max(...pairCoOccurrence(sets).values());
    expect(max).toBeLessThanOrEqual(3);
  });

  it('is deterministic', () => {
    const again = generateBWSSets(makeCriteria(6), 4, 3);
    expect(again).toEqual(sets);
  });
});

describe('generateBWSSets — generality (no hardcoded 6/4)', () => {
  it('scales the number of sets with criteria, size and min appearances', () => {
    // 8 criteria, size 4, min 3 -> ceil(8*3/4) = 6 sets
    const sets = generateBWSSets(makeCriteria(8), 4, 3);
    expect(sets).toHaveLength(6);
    const counts = appearanceCounts(sets, makeCriteria(8));
    for (const v of counts.values()) expect(v).toBeGreaterThanOrEqual(3);
  });

  it('handles set size equal to criteria count', () => {
    const sets = generateBWSSets(makeCriteria(4), 4, 2);
    expect(sets).toHaveLength(2);
    for (const set of sets) expect(new Set(set.criteria_ids).size).toBe(4);
  });

  it('throws when set size exceeds available criteria', () => {
    expect(() => generateBWSSets(makeCriteria(3), 4, 3)).toThrow();
  });
});
