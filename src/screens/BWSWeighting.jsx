import { useState } from 'react';
import {
  mk, mkBase, ROMAN, MK_PHASE_NAMES, MkTopBar, MkPhases, MkBody, MkHeading,
  MkFooter, MkStamped, MkSeal, MkLabel, MkCog,
} from '../mech';

// Rite IV — Priority Calibration (BWS). Preserves Pass 1 logic exactly:
// one set per screen, most/least are mutually exclusive, `complete` gates next.
// The prompt wording is kept verbatim per the brief.
export default function BWSWeighting({ config, session, setSession, criteria, next, back }) {
  const [step, setStep] = useState(0);
  const sets = session.bws_sets;
  const total = sets.length;
  const set = sets[step];
  const response = session.bws_responses[set.set_id];

  const labelOf = (id) => criteria.find((c) => c.id === id)?.label ?? id;

  const setResponse = (kind, id) => {
    setSession((prev) => {
      const current = prev.bws_responses[set.set_id];
      const updated = { ...current, [kind]: id };
      const other = kind === 'most' ? 'least' : 'most';
      if (updated[other] === id) updated[other] = null;
      return { ...prev, bws_responses: { ...prev.bws_responses, [set.set_id]: updated } };
    });
  };

  const complete = response.most != null && response.least != null;
  const advance = () => (step + 1 < total ? setStep(step + 1) : next());
  const goBack = () => (step === 0 ? back() : setStep(step - 1));

  return (
    <div style={mkBase}>
      <MkTopBar step={4} total={5} title="Priority Calibration" />
      <MkPhases step={4} names={MK_PHASE_NAMES} />
      <MkBody>
        <MkHeading
          kicker={`// RITE IV · BATTERY ${ROMAN[step + 1]} OF ${ROMAN[total]} · BEST-WORST CALIBRATION`}
          title="Anoint one most, condemn one least"
          sub="For this event, which of these matters most to you right now? And which matters least?"
        />

        <MkStamped style={{
          background: `linear-gradient(180deg, ${mk.bgSunken} 0%, ${mk.bgVoid} 100%)`,
          border: `1px solid ${mk.brassLo}`, display: 'flex', flexDirection: 'column',
        }} color={mk.brass}>
          {/* header */}
          <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr 130px', background: `linear-gradient(180deg, rgba(184,137,58,0.10) 0%, ${mk.bgPanel} 100%)`, borderBottom: `2px solid ${mk.brassLo}` }}>
            <div style={{ padding: '12px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <MkCog size={13} color={mk.crimsonHot} stroke={1.2} />
              <MkLabel color={mk.crimsonHot}>SUPREME ◆</MkLabel>
            </div>
            <div style={{ padding: '12px 16px', borderLeft: `1px solid ${mk.brassDim}`, borderRight: `1px solid ${mk.brassDim}` }}>
              <MkLabel color={mk.brassHi}>PARAMETER</MkLabel>
            </div>
            <div style={{ padding: '12px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <MkLabel color={mk.parchDim}>◇ BASEST</MkLabel>
              <MkCog size={13} color={mk.parchDim} stroke={1.2} />
            </div>
          </div>

          {set.criteria_ids.map((id, i) => {
            const isMost = response.most === id;
            const isLeast = response.least === id;
            const isLast = i === set.criteria_ids.length - 1;
            return (
              <div key={id} style={{
                display: 'grid', gridTemplateColumns: '130px 1fr 130px',
                borderBottom: isLast ? 'none' : `1px solid ${mk.brassDim}`,
                background: isMost ? 'rgba(200,74,26,0.06)' : isLeast ? 'rgba(184,137,58,0.04)' : 'transparent',
              }}>
                {/* MOST */}
                <button onClick={() => setResponse('most', id)} aria-label={`${labelOf(id)} matters most`} style={{ padding: '20px 0', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                  {isMost
                    ? <MkSeal size={36} label="◆" />
                    : <div style={{ width: 28, height: 28, border: `1.5px solid ${mk.brassLo}`, background: 'transparent' }} />}
                </button>

                {/* PARAMETER */}
                <div style={{ padding: '20px 18px', borderLeft: `1px solid ${mk.brassDim}`, borderRight: `1px solid ${mk.brassDim}`, display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 4, height: 32, background: isMost ? mk.crimsonHot : isLeast ? mk.brass : mk.brassDim, boxShadow: isMost ? mk.crimsonGlow : 'none' }} />
                  <div>
                    <div style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 18, color: isMost ? mk.bgParchHi : mk.parchment, letterSpacing: '0.04em', textTransform: 'uppercase' }} className={isMost ? 'mk-glow' : 'mk-emboss'}>{labelOf(id)}</div>
                    {(isMost || isLeast) && (
                      <div style={{ marginTop: 3, fontFamily: mk.body, fontStyle: 'italic', fontSize: 12, color: isMost ? mk.crimsonHot : mk.brassHi, letterSpacing: '0.04em' }}>
                        {isMost ? '— marked most important in this set' : '— marked least important in this set'}
                      </div>
                    )}
                  </div>
                </div>

                {/* LEAST */}
                <button onClick={() => setResponse('least', id)} aria-label={`${labelOf(id)} matters least`} style={{ padding: '20px 0', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                  {isLeast
                    ? <div style={{ width: 32, height: 32, border: `2px solid ${mk.brass}`, background: 'rgba(184,137,58,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mk.serif, fontWeight: 700, fontSize: 16, color: mk.brassHi }} className="mk-emboss">✕</div>
                    : <div style={{ width: 28, height: 28, border: `1.5px solid ${mk.brassLo}`, background: 'transparent' }} />}
                </button>
              </div>
            );
          })}
        </MkStamped>

        <div style={{ flex: 1 }} />

        {/* battery sequence */}
        <div style={{ marginTop: 14, padding: '12px 16px', background: mk.bgSunken, border: `1px solid ${mk.brassDim}`, display: 'flex', alignItems: 'center', gap: 14 }}>
          <MkLabel color={mk.brassHi}>BATTERY SEQUENCE</MkLabel>
          <div style={{ display: 'flex', gap: 6, flex: 1 }}>
            {sets.map((s, n) => {
              const state = n < step ? 'done' : n === step ? 'active' : 'pending';
              const color = state === 'active' ? mk.crimsonHot : state === 'done' ? mk.brass : mk.brassDim;
              return (
                <div key={s.set_id} style={{
                  flex: 1, padding: '8px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6,
                  border: `1px solid ${color}`,
                  background: state === 'active' ? 'rgba(200,74,26,0.10)' : state === 'done' ? 'rgba(184,137,58,0.06)' : 'transparent',
                  boxShadow: state === 'active' ? 'inset 0 0 14px rgba(200,74,26,0.18)' : 'none',
                }}>
                  <span style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 13, color, letterSpacing: '0.1em' }} className={state === 'active' ? 'mk-glow' : 'mk-emboss'}>{ROMAN[n + 1]}</span>
                  <span style={{ fontFamily: mk.mono, fontSize: 9, color: mk.parchFaint, letterSpacing: '0.15em' }}>{state === 'done' ? 'SEALED' : state === 'active' ? 'OPEN' : '·'}</span>
                </div>
              );
            })}
          </div>
        </div>
      </MkBody>
      <MkFooter
        back="RECEDE" onBack={goBack}
        next={step + 1 < total ? 'NEXT BATTERY' : 'RENDER DECREE'} onNext={advance} enabled={complete}
        hint="SUPREME + BASEST REQUIRED PER BATTERY"
      />
    </div>
  );
}
