import { useMemo } from 'react';
import { calculateResult } from '../lib/scoring';

const ORDINALS = ['', 'highest', 'second-highest', 'third-highest', 'fourth-highest',
  'fifth-highest', 'sixth-highest', 'seventh-highest', 'eighth-highest'];
const ordinal = (n) => ORDINALS[n] || `${n}th-highest`;

export default function Output({ config, session, criteria, restart }) {
  const result = useMemo(() => calculateResult(config, session), [config, session]);

  const labelOf = (id) => criteria.find((c) => c.id === id)?.label ?? id;
  const armyName = (i) => session.army_names[i] || config.armies.labels[i];
  const rankOf = (id) => result.criteria_ranked.indexOf(id) + 1;

  const N = config.criteria.length;
  const winner = result.winner_index;
  const winnerScore = result.scores[winner];
  const loserScore = Math.max(...result.scores.filter((_, i) => i !== winner));
  const margin = winnerScore - loserScore;

  // Criteria the winning army actually took, in weight-rank order.
  const wonByWinner = result.criteria_ranked.filter((id) => session.assignments[id] === winner);
  const topTwo = wonByWinner.slice(0, 2).map(labelOf);

  const maxWeight = Math.max(...Object.values(result.weights));
  // Generalizes the spec's "top three vs lower three": the top half is distinct.
  const topTierSize = Math.ceil(N / 2);

  const heroSentence = () => {
    let s = `Won on ${wonByWinner.length} of ${N} criteria`;
    if (topTwo.length === 2) {
      s += `, including your two highest-weighted factors — ${topTwo[0]} and ${topTwo[1]}`;
    } else if (topTwo.length === 1) {
      s += `, including your highest-weighted factor — ${topTwo[0]}`;
    }
    return `${s}.`;
  };

  return (
    <section className="screen output">
      {/* Zone 1 — Hero card */}
      <div className="hero-card">
        <p className="hero-eyebrow">The pick for this event</p>
        <h2 className="hero-winner">{armyName(winner)}</h2>
        <p className="hero-sentence">{heroSentence()}</p>
        <div className="hero-scores">
          {result.scores.map((score, i) => (
            <div key={i} className={i === winner ? 'score-pill winner' : 'score-pill'}>
              <span className="score-name">{armyName(i)}</span>
              <span className="score-value">{score}</span>
            </div>
          ))}
          <div className="score-margin">Margin: {margin}</div>
        </div>
      </div>

      {/* Zone 2 — Tension callout */}
      {result.tension_criterion && (
        <div className="tension-card">
          <p>
            You gave <strong>{labelOf(result.tension_criterion)}</strong> to{' '}
            <strong>{armyName(session.assignments[result.tension_criterion])}</strong> — and
            weighted it your {ordinal(rankOf(result.tension_criterion))} factor. That&apos;s the
            strongest argument for the other side.
          </p>
        </div>
      )}

      {/* Zone 3 — Criteria breakdown */}
      <div className="breakdown">
        <h3>How it breaks down</h3>
        {result.criteria_ranked.map((id, i) => {
          const rank = i + 1;
          const wonBy = session.assignments[id];
          const isTopTier = i < topTierSize;
          return (
            <div key={id} className={isTopTier ? 'breakdown-row top-tier' : 'breakdown-row'}>
              <span className="rank-badge">#{rank}</span>
              <span className="breakdown-name">{labelOf(id)}</span>
              <div className="breakdown-bar-track">
                <div
                  className={wonBy === winner ? 'breakdown-bar winner' : 'breakdown-bar'}
                  style={{ width: `${(result.weights[id] / maxWeight) * 100}%` }}
                />
              </div>
              <span className="breakdown-winner">
                {wonBy != null ? armyName(wonBy) : '—'}
              </span>
            </div>
          );
        })}
      </div>

      <div className="actions">
        <button className="btn-outline" onClick={restart}>
          Start over
        </button>
      </div>
    </section>
  );
}
