import { useState } from 'react';
import {
  mk, mkBase, ROMAN, MK_PHASE_NAMES, MkTopBar, MkPhases, MkBody, MkHeading,
  MkFooter, MkStamped, MkSeal, MkLabel,
} from '../mech';

const MAX_SWAPS = 2;

// Rite II — Parameter Manifest. Preserves Pass 1 logic exactly: swaps change
// labels only (IDs are fixed), capped at MAX_SWAPS.
export default function CriteriaConfirmation({ config, criteria, setCriteria, next, back }) {
  const [editing, setEditing] = useState({});

  const defaultLabel = (id) => config.criteria.find((c) => c.id === id).label;
  const swappedCount = criteria.filter((c) => c.label !== defaultLabel(c.id)).length;

  const updateLabel = (id, label) => {
    setCriteria((prev) => prev.map((c) => (c.id === id ? { ...c, label } : c)));
  };
  const reset = (id) => {
    updateLabel(id, defaultLabel(id));
    setEditing((e) => ({ ...e, [id]: false }));
  };

  const hasEmpty = criteria.some((c) => c.label.trim().length === 0);

  return (
    <div style={mkBase}>
      <MkTopBar step={2} total={5} title="Parameter Manifest" />
      <MkPhases step={2} names={MK_PHASE_NAMES} />
      <MkBody>
        <MkHeading
          kicker={`// RITE II · VI PARAMETERS · ${ROMAN[MAX_SWAPS]} SUBSTITUTIONS PERMITTED`}
          title="Confirm the parameter manifest"
          sub="These are the six default criteria. Swap up to two for your own if this event calls for something different."
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flex: 1, minHeight: 0, overflow: 'auto' }}>
          {criteria.map((c, i) => {
            const isSwapped = c.label !== defaultLabel(c.id);
            const isEditing = editing[c.id];
            const atLimit = swappedCount >= MAX_SWAPS && !isSwapped;
            return (
              <MkStamped key={c.id} style={{
                background: `linear-gradient(180deg, rgba(184,137,58,0.04) 0%, ${mk.bgSunken} 100%)`,
                border: `1px solid ${isSwapped ? mk.crimson : mk.brassLo}`, padding: 16,
                display: 'flex', gap: 14, alignItems: 'flex-start',
              }} color={isSwapped ? mk.crimsonHot : mk.brassLo}>
                <MkSeal size={42} label={ROMAN[i + 1]} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: mk.mono, fontSize: 9, color: mk.brassHi, letterSpacing: '0.2em' }}>
                    {c.id.toUpperCase()} · PARAM·{ROMAN[i + 1]}{isSwapped ? ' · DEVIATION' : ''}
                  </div>
                  {isEditing ? (
                    <input
                      type="text"
                      autoFocus
                      value={c.label}
                      onChange={(e) => updateLabel(c.id, e.target.value)}
                      onBlur={() => setEditing((s) => ({ ...s, [c.id]: false }))}
                      style={{
                        marginTop: 4, width: '100%', padding: '4px 8px',
                        background: mk.bgVoid, border: `1px solid ${mk.crimsonHot}`, outline: 'none',
                        fontFamily: mk.serif, fontWeight: 700, fontSize: 16, color: mk.bgParchHi,
                        letterSpacing: '0.04em', textTransform: 'uppercase',
                      }}
                    />
                  ) : (
                    <div style={{ marginTop: 4, fontFamily: mk.serif, fontWeight: 700, fontSize: 16, color: mk.parchment, letterSpacing: '0.04em', textTransform: 'uppercase' }} className="mk-emboss">
                      {c.label}
                    </div>
                  )}
                  <div style={{ marginTop: 6, fontFamily: mk.body, fontStyle: 'italic', fontSize: 12.5, color: mk.parchDim, lineHeight: 1.45 }}>
                    {c.desc}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignSelf: 'flex-start' }}>
                  <button
                    onClick={() => setEditing((s) => ({ ...s, [c.id]: true }))}
                    disabled={atLimit}
                    title={atLimit ? `At most ${MAX_SWAPS} substitutions` : undefined}
                    style={{
                      fontFamily: mk.mono, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase',
                      padding: '5px 9px', background: 'transparent',
                      border: `1px solid ${atLimit ? mk.brassDim : mk.brassLo}`,
                      color: atLimit ? mk.parchFaint : mk.parchDim,
                      cursor: atLimit ? 'default' : 'pointer',
                    }}
                  >◄ {isSwapped ? 'EDIT' : 'SUBSTITUTE'}</button>
                  {isSwapped && (
                    <button onClick={() => reset(c.id)} style={{
                      fontFamily: mk.mono, fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase',
                      padding: '5px 9px', background: 'transparent', border: `1px solid ${mk.crimson}`,
                      color: mk.crimsonHot, cursor: 'pointer',
                    }}>RESTORE</button>
                  )}
                </div>
              </MkStamped>
            );
          })}
        </div>

        <div style={{ marginTop: 14, padding: '10px 14px', background: mk.bgSunken, border: `1px solid ${mk.brassDim}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <MkLabel>SUBSTITUTIONS EXPENDED</MkLabel>
            <div style={{ display: 'flex', gap: 4 }}>
              {Array.from({ length: MAX_SWAPS }).map((_, i) => (
                <span key={i} style={{ width: 14, height: 14, border: `1px solid ${mk.brassLo}`, background: i < swappedCount ? mk.crimsonHot : 'transparent', boxShadow: i < swappedCount ? '0 0 8px rgba(200,74,26,0.5)' : 'none' }} />
              ))}
            </div>
            <span style={{ fontFamily: mk.mono, fontSize: 10, color: mk.parchFaint, letterSpacing: '0.15em' }}>{swappedCount} / {ROMAN[MAX_SWAPS]}</span>
          </div>
          <MkLabel color={mk.parchFaint}>// CUSTOM INSCRIPTION · ADEPT-LEVEL DEVIATION</MkLabel>
        </div>
      </MkBody>
      <MkFooter
        back="REVISE SUBJECTS" onBack={back}
        next="SEAL MANIFEST" onNext={next} enabled={!hasEmpty}
        hint="PARAMETERS DEFINE THE RITE · SEAL TO PROCEED"
      />
    </div>
  );
}
