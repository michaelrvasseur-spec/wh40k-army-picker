import { useState } from 'react';
import {
  mk, mkBase, ROMAN, MK_PHASE_NAMES, MkTopBar, MkPhases, MkBody, MkHeading,
  MkFooter, MkStamped, MkSeal, MkLabel,
} from '../mech';

// Rite III — Binary Adjudication. One criterion per screen (Pass 1 structure
// preserved). Forced choice framed as a targeting decree: picking a subject
// records the verdict and auto-advances; the last verdict calls next().
export default function ArmyAssignment({ config, session, setSession, criteria, next, back }) {
  const [step, setStep] = useState(0);
  const total = criteria.length;
  const current = criteria[step];
  const armyName = (i) => session.army_names[i] || config.armies.labels[i];

  const choose = (armyIndex) => {
    setSession((prev) => ({
      ...prev,
      assignments: { ...prev.assignments, [current.id]: armyIndex },
    }));
    if (step + 1 < total) setStep(step + 1);
    else next();
  };

  const goBack = () => (step === 0 ? back() : setStep(step - 1));
  const selected = session.assignments[current.id];
  const renderedCount = Object.values(session.assignments).filter((v) => v != null).length;

  return (
    <div style={mkBase}>
      <MkTopBar step={3} total={5} title="Binary Adjudication" />
      <MkPhases step={3} names={MK_PHASE_NAMES} />
      <MkBody>
        <MkHeading
          kicker={`// RITE III · VERDICT ${ROMAN[step + 1]} OF ${ROMAN[total]}`}
          title="Render the verdict"
          sub="Designate the superior subject for this parameter. Forced choice, no ties — commit the decree."
        />

        {/* Target parameter plate */}
        <MkStamped style={{
          background: `linear-gradient(180deg, rgba(200,74,26,0.08) 0%, ${mk.bgSunken} 100%)`,
          border: `1px solid ${mk.brassLo}`, padding: '16px 20px',
          display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16,
        }} color={mk.crimsonHot}>
          <span style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 20, color: mk.brassHi, letterSpacing: '0.06em', padding: '6px 12px', border: `1px solid ${mk.brass}`, background: 'rgba(184,137,58,0.10)' }} className="mk-emboss">{ROMAN[step + 1]}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <MkLabel color={mk.crimsonHot}>TARGET PARAMETER</MkLabel>
            <div style={{ marginTop: 4, fontFamily: mk.serif, fontWeight: 700, fontSize: 24, color: mk.parchment, letterSpacing: '0.04em', textTransform: 'uppercase' }} className="mk-emboss">{current.label}</div>
            <div style={{ marginTop: 4, fontFamily: mk.body, fontStyle: 'italic', fontSize: 13, color: mk.parchDim, lineHeight: 1.45 }}>{current.desc}</div>
          </div>
        </MkStamped>

        {/* Two targeting panels */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, flex: 1, minHeight: 0 }}>
          {config.armies.labels.map((_, i) => {
            const picked = selected === i;
            const roman = ROMAN[i + 1];
            return (
              <button key={i} onClick={() => choose(i)} style={{
                position: 'relative', overflow: 'hidden', textAlign: 'left', cursor: 'pointer',
                border: `1px solid ${picked ? mk.crimsonHot : mk.brassLo}`,
                borderLeft: `${picked ? 4 : 1}px solid ${picked ? mk.crimsonHot : mk.brassLo}`,
                background: picked
                  ? 'linear-gradient(180deg, rgba(200,74,26,0.20) 0%, rgba(139,26,26,0.06) 100%)'
                  : `linear-gradient(180deg, rgba(184,137,58,0.04) 0%, ${mk.bgSunken} 100%)`,
                boxShadow: picked ? `inset 0 0 40px rgba(200,74,26,0.20), ${mk.crimsonGlow}` : 'none',
                padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16,
              }} className={picked ? 'mk-glow' : undefined}>
                {picked && <div style={{ position: 'absolute', top: 12, right: 12 }}><MkLabel color={mk.crimsonHot}>◎ TARGET LOCKED</MkLabel></div>}
                <MkSeal size={48} label={picked ? '✓' : roman} />
                <MkLabel color={picked ? mk.crimsonHot : mk.parchDim}>SUBJECT · {roman}</MkLabel>
                <div style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 22, color: picked ? mk.bgParchHi : mk.parchment, letterSpacing: '0.04em', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.15 }} className={picked ? 'mk-glow' : 'mk-emboss'}>
                  {armyName(i)}
                </div>
                <div style={{ fontFamily: mk.serif, fontWeight: 600, fontSize: 12, color: picked ? mk.bgParchHi : mk.parchFaint, letterSpacing: '0.24em', textTransform: 'uppercase', padding: '6px 14px', border: `1px solid ${picked ? mk.crimsonHot : mk.brassDim}`, background: picked ? 'rgba(200,74,26,0.18)' : 'transparent' }}>
                  {picked ? `${roman} · DECREED` : `MARK ${roman}`}
                </div>
              </button>
            );
          })}
        </div>

        {/* Verdicts-rendered strip */}
        <div style={{ marginTop: 14, padding: '10px 14px', background: mk.bgSunken, border: `1px solid ${mk.brassDim}`, display: 'flex', alignItems: 'center', gap: 12 }}>
          <MkLabel color={renderedCount === total ? mk.crimsonHot : mk.brassHi}>
            VERDICTS RENDERED · {String(renderedCount).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </MkLabel>
          <div style={{ flex: 1, display: 'flex', gap: 3 }}>
            {criteria.map((c) => (
              <div key={c.id} style={{ flex: 1, height: 6, background: session.assignments[c.id] != null ? mk.crimsonHot : mk.brassDim, boxShadow: session.assignments[c.id] != null ? '0 0 8px rgba(200,74,26,0.5)' : 'none' }} />
            ))}
          </div>
          <MkLabel color={mk.parchFaint}>{total - renderedCount} OUTSTANDING</MkLabel>
        </div>
      </MkBody>
      <MkFooter back="RECEDE" onBack={goBack} next="" hint="MARK A SUBJECT TO DECREE THE VERDICT" />
    </div>
  );
}
