import { useMemo } from 'react';
import { calculateResult } from '../lib/scoring';
import {
  mk, mkBase, ROMAN, MK_PHASE_NAMES, MkTopBar, MkPhases, MkStamped, MkSeal,
  MkCog, MkLabel, MkDivider,
} from '../mech';

const ORDINALS = ['', 'highest', 'second highest', 'third highest', 'fourth highest',
  'fifth highest', 'sixth highest', 'seventh highest', 'eighth highest'];
const ordinal = (n) => ORDINALS[n] || `${n}th highest`;

// Rite V — Cogitator Decree. Pure presentation over the Pass 1 result object;
// no scoring logic changed. Display derives decimals from the 0–100 scores.
export default function Output({ config, session, criteria, restart }) {
  const result = useMemo(() => calculateResult(config, session), [config, session]);

  const labelOf = (id) => criteria.find((c) => c.id === id)?.label ?? id;
  const armyName = (i) => session.army_names[i] || config.armies.labels[i];
  const rankOf = (id) => result.criteria_ranked.indexOf(id) + 1;

  const N = config.criteria.length;
  const winner = result.winner_index;
  const winnerScore = result.scores[winner];
  const loserScore = Math.max(...result.scores.filter((_, i) => i !== winner));
  const margin = (winnerScore - loserScore) / 100;
  const dec = (n) => (n / 100).toFixed(2);
  const signed = (n) => `+${n.toFixed(2)}`.replace('+0.', '+.');

  const wonByWinner = result.criteria_ranked.filter((id) => session.assignments[id] === winner);
  const topTwo = wonByWinner.slice(0, 2).map(labelOf);

  const heroSentence = () => {
    let s = `Won on ${wonByWinner.length} of ${N} criteria`;
    if (topTwo.length === 2) s += `, including your two highest-weighted ones — ${topTwo[0]} and ${topTwo[1]}`;
    else if (topTwo.length === 1) s += `, including your highest-weighted one — ${topTwo[0]}`;
    return `${s}.`;
  };

  const tc = result.tension_criterion;

  return (
    <div style={mkBase}>
      <MkTopBar step={5} total={5} title="Cogitator Decree" />
      <MkPhases step={5} names={MK_PHASE_NAMES} />
      <div style={{
        flex: 1, overflow: 'auto', position: 'relative',
        background: `radial-gradient(ellipse at 50% 0%, rgba(200,74,26,0.10) 0%, transparent 50%), ${mk.bgForge}`,
        padding: '22px 28px',
      }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: `radial-gradient(${mk.brassDim} 1px, transparent 1.4px)`, backgroundSize: '24px 24px', opacity: 0.2 }} />

        {/* ── Hero decree ── */}
        <MkStamped style={{
          position: 'relative', overflow: 'hidden',
          background: `linear-gradient(180deg, rgba(200,74,26,0.12) 0%, rgba(139,26,26,0.04) 60%, transparent 100%), ${mk.bgPanel}`,
          border: `2px solid ${mk.crimson}`, boxShadow: `inset 0 0 80px rgba(200,74,26,0.12), ${mk.crimsonGlow}`, padding: 24,
        }} color={mk.crimsonHot}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24, flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 280, paddingRight: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MkCog size={20} color={mk.crimsonHot} stroke={1.5} glow />
                <MkLabel color={mk.crimsonHot}>FINAL DECREE · OMNISSIAH PROTECTS</MkLabel>
              </div>
              <div style={{ marginTop: 14, fontFamily: mk.serif, fontWeight: 700, fontSize: 36, color: mk.bgParchHi, letterSpacing: '0.05em', textTransform: 'uppercase', lineHeight: 1.1 }} className="mk-glow">
                {armyName(winner)}
              </div>
              <div style={{ marginTop: 14, fontFamily: mk.body, fontStyle: 'italic', fontSize: 15, color: mk.parchment, maxWidth: 560, lineHeight: 1.55 }}>
                {heroSentence()}
              </div>
            </div>

            {/* score readout */}
            <div style={{ display: 'flex', flexShrink: 0, border: `1px solid ${mk.brassLo}` }}>
              {result.scores.map((score, i) => (
                <div key={i} style={{ padding: '14px 22px', borderRight: `1px solid ${mk.brassDim}`, textAlign: 'center', background: mk.bgVoid }}>
                  <MkLabel color={i === winner ? mk.crimsonHot : mk.parchDim}>SUBJECT · {ROMAN[i + 1]}</MkLabel>
                  <div style={{ marginTop: 4, fontFamily: mk.mono, fontSize: 30, color: i === winner ? mk.bgParchHi : mk.parchDim, letterSpacing: '0.06em' }} className={i === winner ? 'mk-glow' : undefined}>{dec(score)}</div>
                </div>
              ))}
              <div style={{ padding: '14px 22px', textAlign: 'center', background: mk.bgVoid }}>
                <MkLabel color={mk.brassHi}>MARGIN</MkLabel>
                <div style={{ marginTop: 4, fontFamily: mk.mono, fontSize: 30, color: mk.crimsonHot, letterSpacing: '0.06em' }} className="mk-glow">{signed(margin)}</div>
              </div>
            </div>
          </div>

          {/* official seals row */}
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px dashed ${mk.brassLo}`, display: 'flex', alignItems: 'center', gap: 18 }}>
            <MkSeal size={32} label="✚" />
            <div style={{ fontFamily: mk.mono, fontSize: 9, color: mk.parchFaint, letterSpacing: '0.2em', flex: 1 }}>SANCTIONED · CLG-IV / 0x4F-9A2C · ARCHIVE M.41 · OMNISSIAH PROTECTS</div>
            <MkSeal size={32} label="☩" />
          </div>
        </MkStamped>

        {/* ── Tension callout ── */}
        {tc && (
          <div style={{ marginTop: 14, position: 'relative', border: `1px solid ${mk.brass}`, background: 'linear-gradient(180deg, rgba(184,137,58,0.10) 0%, rgba(184,137,58,0.02) 100%)', padding: '14px 18px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '0 0 auto', padding: '5px 10px', border: `1px solid ${mk.brass}`, background: 'rgba(184,137,58,0.15)' }}>
              <MkCog size={11} color={mk.brassHi} stroke={1.2} />
              <span style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 11, color: mk.brassHi, letterSpacing: '0.2em', whiteSpace: 'nowrap' }} className="mk-emboss">CONTRADICTION FLAGGED</span>
            </div>
            <div style={{ flex: 1, fontFamily: mk.body, fontStyle: 'italic', fontSize: 14, color: mk.parchment, lineHeight: 1.55 }}>
              You gave <b style={{ color: mk.bgParchHi, fontStyle: 'normal' }}>{labelOf(tc)}</b> to
              <b style={{ color: mk.bgParchHi, fontStyle: 'normal' }}> {armyName(session.assignments[tc])}</b>, and weighted it
              <b style={{ color: mk.bgParchHi, fontStyle: 'normal' }}> {ordinal(rankOf(tc))}</b>. That&apos;s the strongest case for picking the other army.
            </div>
          </div>
        )}

        {/* ── Parameter Analysis breakdown ── */}
        <div style={{ marginTop: 18 }}>
          <MkDivider label="PARAMETER ANALYSIS · SORTED BY WEIGHT" />
          <div style={{ border: `1px solid ${mk.brassLo}`, background: mk.bgSunken }}>
            <div style={{ display: 'grid', gridTemplateColumns: '60px 1.4fr 2.4fr 90px 100px', padding: '10px 14px', background: `linear-gradient(180deg, rgba(184,137,58,0.10) 0%, ${mk.bgPanel} 100%)`, borderBottom: `2px solid ${mk.brassLo}`, gap: 12, alignItems: 'center' }}>
              <MkLabel color={mk.brassHi}>RANK</MkLabel>
              <MkLabel color={mk.brassHi}>PARAMETER</MkLabel>
              <MkLabel color={mk.brassHi}>I — — — — II</MkLabel>
              <MkLabel color={mk.brassHi}>WEIGHT</MkLabel>
              <MkLabel color={mk.brassHi}>VERDICT</MkLabel>
            </div>
            {result.criteria_ranked.map((id, i) => {
              const wonBy = session.assignments[id];
              const winnerSide = wonBy != null ? ROMAN[wonBy + 1] : '—';
              const isTension = id === tc;
              const wonByFirst = wonBy === 0;
              return (
                <div key={id} style={{
                  display: 'grid', gridTemplateColumns: '60px 1.4fr 2.4fr 90px 100px', padding: '14px 14px', gap: 12, alignItems: 'center',
                  borderBottom: i < result.criteria_ranked.length - 1 ? `1px solid ${mk.brassDim}` : 'none',
                  background: isTension ? 'rgba(184,137,58,0.05)' : i % 2 === 1 ? 'rgba(184,137,58,0.02)' : 'transparent',
                }}>
                  <div style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 18, color: mk.brassHi, letterSpacing: '0.06em' }} className="mk-emboss">{ROMAN[i + 1]}</div>
                  <div style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 13, color: mk.parchment, letterSpacing: '0.04em' }} className="mk-emboss">{labelOf(id).toUpperCase()}</div>
                  {/* bar (I vs II) */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 11, color: wonByFirst ? mk.crimsonHot : mk.parchFaint, width: 18, textAlign: 'center' }}>I</span>
                    <div style={{ flex: 1, display: 'flex', height: 14, border: `1px solid ${mk.brassDim}`, background: mk.bgVoid }}>
                      <div style={{ width: `${wonByFirst ? 100 : 0}%`, background: `linear-gradient(90deg, ${mk.crimson} 0%, ${mk.crimsonHot} 100%)`, boxShadow: wonByFirst ? 'inset 0 0 8px rgba(255,90,60,0.6)' : 'none' }} />
                      <div style={{ width: `${wonBy === 1 ? 100 : 0}%`, background: `linear-gradient(90deg, ${mk.brassLo} 0%, ${mk.brassHi} 100%)` }} />
                    </div>
                    <span style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 11, color: wonBy === 1 ? mk.brassHi : mk.parchFaint, width: 18, textAlign: 'center' }}>II</span>
                  </div>
                  <div style={{ fontFamily: mk.mono, fontSize: 13, color: mk.parchment, letterSpacing: '0.06em' }}>{result.weights[id].toFixed(2)}</div>
                  <div style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 11, padding: '6px 10px', textAlign: 'center', letterSpacing: '0.2em', border: `1px solid ${wonByFirst ? mk.crimsonHot : mk.brass}`, color: wonByFirst ? mk.bgParchHi : mk.brassHi, background: wonByFirst ? 'rgba(200,74,26,0.18)' : 'rgba(184,137,58,0.10)', boxShadow: wonByFirst ? '0 0 10px rgba(200,74,26,0.25)' : 'none' }} className={wonByFirst ? 'mk-glow' : 'mk-emboss'}>{winnerSide} TAKES</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Actions footer ── */}
        <div style={{ marginTop: 18, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <button onClick={restart} style={{ padding: '10px 18px', background: 'transparent', border: `1px solid ${mk.brassLo}`, color: mk.parchDim, fontFamily: mk.serif, fontSize: 12, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', cursor: 'pointer' }} className="mk-emboss">◀ NEW RITE</button>
          <div style={{ flex: 1 }} />
          <div style={{ padding: '10px 14px', fontFamily: mk.mono, fontSize: 10, color: mk.parchFaint, letterSpacing: '0.2em', border: `1px dashed ${mk.brassDim}` }}>RELIQUARY · EXPORT — DEFERRED · MK·II</div>
        </div>
      </div>
    </div>
  );
}
