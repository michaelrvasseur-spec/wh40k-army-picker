import {
  mk, mkBase, ROMAN, MkTopBar, MkPhases, MkBody, MkHeading, MkFooter,
  MkStamped, MkSeal, MkLabel, MkDivider,
} from '../mech';
import { MK_PHASE_NAMES } from '../mech';

// Rite I — Designation of Subjects. Preserves Pass 1 logic exactly:
// inputs bound to session.army_names, `allNamed` gates advancing.
export default function ArmySelection({ config, session, setSession, next, back }) {
  const setName = (index, value) => {
    setSession((prev) => {
      const army_names = [...prev.army_names];
      army_names[index] = value;
      return { ...prev, army_names };
    });
  };

  const allNamed = session.army_names.every((n) => n.trim().length > 0);

  return (
    <div style={mkBase}>
      <MkTopBar step={1} total={5} title="Designation of Subjects" />
      <MkPhases step={1} names={MK_PHASE_NAMES} />
      <MkBody>
        <MkHeading
          kicker="// RITE I · TWO ASSETS REQUIRED"
          title="Inscribe the two subjects"
          sub="Name the two armies you're choosing between for this event. You can revise them before sealing the rite."
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 18, flex: 1, minHeight: 0, alignItems: 'stretch' }}>
          {/* Subject I */}
          <SubjectPanel index={0} value={session.army_names[0]} placeholder={config.armies.labels[0]} onChange={setName} />

          {/* Versus seal */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: '0 4px' }}>
            <div style={{ width: 1, flex: 1, background: `linear-gradient(180deg, transparent, ${mk.brassLo}, transparent)` }} />
            <MkSeal size={56} label="⚔" />
            <div style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 13, color: mk.crimsonHot, letterSpacing: '0.3em' }} className="mk-glow">VERSUS</div>
            <div style={{ width: 1, flex: 1, background: `linear-gradient(180deg, transparent, ${mk.brassLo}, transparent)` }} />
          </div>

          {/* Subject II */}
          <SubjectPanel index={1} value={session.army_names[1]} placeholder={config.armies.labels[1]} onChange={setName} />
        </div>
      </MkBody>
      <MkFooter
        back="RECEDE" onBack={back}
        next="BIND SUBJECTS" onNext={next} enabled={allNamed}
        hint={allNamed ? 'BOTH SUBJECTS INSCRIBED' : 'BOTH SUBJECTS MUST BE INSCRIBED'}
      />
    </div>
  );
}

function SubjectPanel({ index, value, placeholder, onChange }) {
  const inscribed = value.trim().length > 0;
  const roman = ROMAN[index + 1];
  return (
    <MkStamped style={{
      background: inscribed
        ? `linear-gradient(180deg, rgba(184,137,58,0.06) 0%, ${mk.bgSunken} 100%)`
        : mk.bgSunken,
      border: `1px ${inscribed ? 'solid' : 'dashed'} ${inscribed ? mk.brassLo : mk.brassDim}`,
      padding: 22, display: 'flex', flexDirection: 'column',
    }} color={inscribed ? mk.brass : mk.brassDim}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <MkSeal size={32} label={roman} />
          <div>
            <MkLabel color={inscribed ? mk.brassHi : mk.parchDim}>SUBJECT · {roman}</MkLabel>
            <div style={{ fontFamily: mk.mono, fontSize: 9, color: inscribed ? mk.parchFaint : mk.crimsonHot, letterSpacing: '0.2em', marginTop: 2 }}>
              {inscribed ? 'STATUS · INSCRIBED' : 'STATUS · AWAITING INSCRIPTION'}
            </div>
          </div>
        </div>
        <span style={{ padding: '4px 8px', border: `1px ${inscribed ? 'solid' : 'dashed'} ${inscribed ? mk.brassLo : mk.brassDim}`, fontFamily: mk.mono, fontSize: 9, color: mk.parchDim, letterSpacing: '0.2em' }}>
          FOLIO {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(index, e.target.value)}
        style={{
          marginTop: 16, padding: '14px 16px', width: '100%',
          background: `linear-gradient(180deg, ${mk.bgParchHi} 0%, ${mk.bgParch} 100%)`,
          border: `1px solid ${mk.brassLo}`, outline: 'none',
          fontFamily: mk.serif, fontWeight: 700, fontSize: 22,
          color: mk.inkDark, letterSpacing: '0.04em', textTransform: 'uppercase', lineHeight: 1.1,
        }}
        className="mk-warpaint"
      />

      <div style={{ flex: 1 }} />
      <MkDivider />
      <span style={{ fontFamily: mk.body, fontStyle: 'italic', fontSize: 12, color: mk.parchFaint, textAlign: 'center' }}>
        You can change this before sealing the rite.
      </span>
    </MkStamped>
  );
}
