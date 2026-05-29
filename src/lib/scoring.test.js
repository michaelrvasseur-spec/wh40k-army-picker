import { describe, it, expect } from 'vitest';
import { deriveWeights, calculateResult } from './scoring';

const config = {
  armies: { count: 2, labels: ['A', 'B'] },
  criteria: [
    { id: 'c1', label: 'C1' },
    { id: 'c2', label: 'C2' },
    { id: 'c3', label: 'C3' },
    { id: 'c4', label: 'C4' },
  ],
};

// Helper to build a session with given assignments + bws responses.
const session = (assignments, responses) => ({
  army_names: ['A', 'B'],
  assignments,
  bws_sets: [],
  bws_responses: responses,
});

describe('deriveWeights', () => {
  it('distributes weight equally when there are no responses', () => {
    const w = deriveWeights(config, session({}, {}));
    Object.values(w).forEach((v) => expect(v).toBeCloseTo(0.25));
    expect(Object.values(w).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
  });

  it('orders weights by (most − least) and sums to 1', () => {
    const w = deriveWeights(
      config,
      session(
        {},
        {
          s1: { most: 'c1', least: 'c4' },
          s2: { most: 'c1', least: 'c4' },
          s3: { most: 'c2', least: 'c3' },
        },
      ),
    );
    expect(Object.values(w).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
    expect(w.c1).toBeGreaterThan(w.c2);
    expect(w.c2).toBeGreaterThan(w.c3);
    expect(w.c3).toBeGreaterThan(w.c4);
    expect(w.c4).toBeCloseTo(0); // lowest raw score shifts to 0
  });

  it('gives tied criteria equal weight', () => {
    const w = deriveWeights(
      config,
      session({}, { s1: { most: 'c1', least: 'c2' }, s2: { most: 'c2', least: 'c1' } }),
    );
    expect(w.c1).toBeCloseTo(w.c2);
    expect(w.c3).toBeCloseTo(w.c4);
  });
});

describe('calculateResult', () => {
  const responses = {
    s1: { most: 'c1', least: 'c4' },
    s2: { most: 'c1', least: 'c4' },
    s3: { most: 'c2', least: 'c3' },
  };

  it('picks the army with the higher weighted total as winner', () => {
    // Army 0 wins the two highest-weighted criteria.
    const result = calculateResult(
      config,
      session({ c1: 0, c2: 0, c3: 1, c4: 1 }, responses),
    );
    expect(result.winner_index).toBe(0);
    expect(result.scores[0]).toBeGreaterThan(result.scores[1]);
    expect(result.criteria_ranked[0]).toBe('c1');
  });

  it('scores both armies to a total of ~100 (within rounding)', () => {
    // Weighted totals sum to exactly 1.0; the displayed 0–100 scores are each
    // rounded independently, so their sum may be 99–101.
    const result = calculateResult(
      config,
      session({ c1: 0, c2: 1, c3: 0, c4: 1 }, responses),
    );
    expect(result.scores[0] + result.scores[1]).toBeGreaterThanOrEqual(99);
    expect(result.scores[0] + result.scores[1]).toBeLessThanOrEqual(101);
  });

  it('detects the highest-weighted criterion won by a losing army', () => {
    // Army 0 wins overall, but the loser (army 1) took c2 (2nd-highest weight).
    const result = calculateResult(
      config,
      session({ c1: 0, c2: 1, c3: 0, c4: 0 }, responses),
    );
    expect(result.winner_index).toBe(0);
    expect(result.tension_criterion).toBe('c2');
  });

  it('reports no tension when the winner took every criterion', () => {
    const result = calculateResult(
      config,
      session({ c1: 0, c2: 0, c3: 0, c4: 0 }, responses),
    );
    expect(result.tension_criterion).toBeNull();
  });

  it('generalizes to more than two armies', () => {
    const threeArmyConfig = { ...config, armies: { count: 3, labels: ['A', 'B', 'C'] } };
    const result = calculateResult(
      threeArmyConfig,
      session({ c1: 2, c2: 2, c3: 1, c4: 0 }, responses),
    );
    expect(result.scores).toHaveLength(3);
    expect(result.winner_index).toBe(2);
  });
});
