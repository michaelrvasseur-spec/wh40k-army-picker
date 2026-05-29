// Mechanicus design system — palette, fonts, and shared chrome components.
// Ported from the Ad Mech design handoff (mech-core / mech-chrome). Crimson +
// brass + parchment on warm forge-dark. Cinzel (institutional serif) +
// Share Tech Mono (data) + IM Fell English (illuminated body).
//
// This is presentation only — no app logic lives here.

export const mk = {
  bgVoid: '#0a0503',
  bgForge: '#1a0f0a',
  bgPanel: '#211410',
  bgSunken: '#140906',
  bgParch: '#c8b89a',
  bgParchHi: '#d8c9a8',
  bgParchLo: '#b4a384',
  crimson: '#8b1a1a',
  crimsonHot: '#c84a1a',
  crimsonGlow: '0 0 14px rgba(200,74,26,0.55), 0 0 36px rgba(139,26,26,0.25)',
  brass: '#b8893a',
  brassHi: '#dab06a',
  brassLo: '#5a3f15',
  brassDim: '#3a2a10',
  parchment: '#c8b89a',
  parchDim: '#8a7d68',
  parchFaint: '#5a5040',
  inkDark: '#2a1810',
  inkMid: '#4a3020',
  serif: '"Cinzel", "Trajan Pro", serif',
  body: '"IM Fell English", "Garamond", serif',
  mono: '"Share Tech Mono", "Courier New", monospace',
};

export const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

export const MK_PHASE_NAMES = ['DESIGNATION', 'PARAMETERS', 'ADJUDICATION', 'CALIBRATION', 'DECREE'];

export const mkBase = {
  width: '100%', minHeight: '100vh', position: 'relative',
  background: mk.bgForge, color: mk.parchment,
  fontFamily: mk.body, fontSize: 14,
  display: 'flex', flexDirection: 'column', overflow: 'hidden', boxSizing: 'border-box',
};

// Generic 8-tooth cog — original, non-trademarked.
export const MkCog = ({ size = 16, color = mk.brass, glow = false, spin = false, stroke = 1 }) => (
  <svg viewBox="0 0 32 32" width={size} height={size}
    style={{ flex: '0 0 auto', filter: glow ? `drop-shadow(0 0 4px ${color})` : 'none',
             animation: spin ? 'mkPulse 3s ease-in-out infinite' : 'none' }}>
    <g fill="none" stroke={color} strokeWidth={stroke}>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i * 45) * Math.PI / 180;
        const x1 = 16 + Math.cos(a) * 11, y1 = 16 + Math.sin(a) * 11;
        const x2 = 16 + Math.cos(a) * 14, y2 = 16 + Math.sin(a) * 14;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={stroke * 2.2} />;
      })}
      <circle cx="16" cy="16" r="10.5" />
      <circle cx="16" cy="16" r="6" />
      <circle cx="16" cy="16" r="1.6" fill={color} />
    </g>
  </svg>
);

// Brass-stamped frame corners.
export const MkCorner = ({ pos, size = 10, color = mk.brassLo }) => {
  const base = { position: 'absolute', width: size, height: size, pointerEvents: 'none' };
  const styles = {
    tl: { ...base, top: -1, left: -1, borderTop: `2px solid ${color}`, borderLeft: `2px solid ${color}` },
    tr: { ...base, top: -1, right: -1, borderTop: `2px solid ${color}`, borderRight: `2px solid ${color}` },
    bl: { ...base, bottom: -1, left: -1, borderBottom: `2px solid ${color}`, borderLeft: `2px solid ${color}` },
    br: { ...base, bottom: -1, right: -1, borderBottom: `2px solid ${color}`, borderRight: `2px solid ${color}` },
  };
  return <div style={styles[pos]} />;
};

export const MkStamped = ({ children, style, color = mk.brassLo, corners = true }) => (
  <div style={{ position: 'relative', ...style }}>
    {corners && (
      <>
        <MkCorner pos="tl" color={color} />
        <MkCorner pos="tr" color={color} />
        <MkCorner pos="bl" color={color} />
        <MkCorner pos="br" color={color} />
      </>
    )}
    {children}
  </div>
);

// ─── Top header: official document stamp ─────────────────────────────────
export const MkTopBar = ({ step, total, title, refCode = 'CLG-IV / 0x4F-9A2C', forge = 'ARCHIVE M.41' }) => (
  <div style={{
    flex: '0 0 auto', position: 'relative',
    background: `linear-gradient(180deg, ${mk.bgPanel} 0%, ${mk.bgForge} 100%)`,
    borderBottom: `2px solid ${mk.brassLo}`,
    display: 'grid', gridTemplateColumns: '1fr auto 1fr',
    padding: '10px 22px', alignItems: 'center', gap: 18,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <MkCog size={22} color={mk.brass} stroke={1.2} />
      <div>
        <div style={{ fontFamily: mk.mono, fontSize: 9, color: mk.parchFaint, letterSpacing: '0.2em', textTransform: 'uppercase' }}>// CLASSIFICATION REF</div>
        <div style={{ fontFamily: mk.mono, fontSize: 11, color: mk.brassHi, letterSpacing: '0.15em', marginTop: 2 }}>{refCode}</div>
      </div>
    </div>
    <div style={{ textAlign: 'center', padding: '4px 28px', borderLeft: `1px solid ${mk.brassDim}`, borderRight: `1px solid ${mk.brassDim}` }}>
      <div style={{ fontFamily: mk.mono, fontSize: 9, color: mk.parchFaint, letterSpacing: '0.3em', textTransform: 'uppercase' }}>CALCULUS-LOGI · ARMAMENT TRIAGE · MK·I</div>
      <div style={{ marginTop: 4, fontFamily: mk.serif, fontWeight: 700, fontSize: 16, color: mk.parchment, letterSpacing: '0.16em', textTransform: 'uppercase' }} className="mk-emboss">{title}</div>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12 }}>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontFamily: mk.mono, fontSize: 9, color: mk.parchFaint, letterSpacing: '0.2em', textTransform: 'uppercase' }}>EPOCH // RITE</div>
        <div style={{ fontFamily: mk.mono, fontSize: 11, color: mk.brassHi, letterSpacing: '0.15em', marginTop: 2 }}>{forge} · {ROMAN[step]} OF {ROMAN[total]}</div>
      </div>
      <div style={{ padding: '3px 8px', border: `1px solid ${mk.crimson}`, background: 'rgba(139,26,26,0.15)', fontFamily: mk.mono, fontSize: 9, color: mk.crimsonHot, letterSpacing: '0.2em' }}>SANCTIONED</div>
    </div>
  </div>
);

// ─── Phases: Roman-numeral plates I … V ──────────────────────────────────
export const MkPhases = ({ step, total = 5, names }) => (
  <div style={{
    flex: '0 0 auto', background: mk.bgSunken,
    borderBottom: `1px solid ${mk.brassDim}`,
    padding: '10px 22px', display: 'flex', alignItems: 'center', gap: 10,
  }}>
    <span style={{ fontFamily: mk.mono, fontSize: 9, color: mk.parchFaint, letterSpacing: '0.25em', textTransform: 'uppercase' }}>SACRED&nbsp;SEQUENCE</span>
    <div style={{ flex: 1, display: 'flex', gap: 4 }}>
      {Array.from({ length: total }).map((_, i) => {
        const state = i < step - 1 ? 'done' : i === step - 1 ? 'active' : 'pending';
        const color = state === 'active' ? mk.crimsonHot : state === 'done' ? mk.brass : mk.brassDim;
        return (
          <div key={i} style={{
            flex: 1, padding: '6px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
            border: `1px solid ${color}`,
            background: state === 'active' ? 'rgba(200,74,26,0.10)' : state === 'done' ? 'rgba(184,137,58,0.06)' : 'transparent',
            boxShadow: state === 'active' ? 'inset 0 0 16px rgba(200,74,26,0.18)' : 'none',
          }}>
            <span style={{ fontFamily: mk.serif, fontWeight: 700, fontSize: 12, color, letterSpacing: '0.1em' }} className={state === 'active' ? 'mk-glow' : 'mk-emboss'}>{ROMAN[i + 1]}</span>
            <span style={{ fontFamily: mk.mono, fontSize: 8, color: state === 'pending' ? mk.parchFaint : mk.parchDim, letterSpacing: '0.15em', textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{names ? names[i] : ''}</span>
          </div>
        );
      })}
    </div>
  </div>
);

export const MkFooter = ({ back = 'RECEDE', next = 'INVOKE', enabled = true, hint, onBack, onNext }) => (
  <div style={{
    flex: '0 0 auto', height: 60,
    background: `linear-gradient(180deg, ${mk.bgPanel} 0%, ${mk.bgVoid} 100%)`,
    borderTop: `2px solid ${mk.brassLo}`,
    display: 'flex', alignItems: 'stretch',
  }}>
    {back && (
      <button onClick={onBack} style={{
        padding: '0 26px', background: 'transparent', border: 'none', borderRight: `1px solid ${mk.brassDim}`,
        color: mk.parchDim, fontFamily: mk.serif, fontSize: 13, fontWeight: 600, letterSpacing: '0.28em', textTransform: 'uppercase', cursor: 'pointer',
      }} className="mk-emboss">◀&nbsp;&nbsp;{back}</button>
    )}
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: mk.mono, fontSize: 10, color: mk.parchFaint, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
      <MkCog size={14} color={mk.brassDim} stroke={1.2} />
      <span>{hint}</span>
      <MkCog size={14} color={mk.brassDim} stroke={1.2} />
    </div>
    {next && (
      <button onClick={enabled ? onNext : undefined} disabled={!enabled} style={{
        padding: '0 32px', border: 'none', borderLeft: `2px solid ${enabled ? mk.crimsonHot : mk.brassDim}`,
        background: enabled ? 'linear-gradient(180deg, rgba(200,74,26,0.30) 0%, rgba(139,26,26,0.10) 100%)' : 'transparent',
        color: enabled ? mk.bgParchHi : mk.parchFaint, fontFamily: mk.serif, fontSize: 14, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase',
        boxShadow: enabled ? 'inset 0 0 22px rgba(200,74,26,0.25)' : 'none', cursor: enabled ? 'pointer' : 'default',
      }} className={enabled ? 'mk-glow' : 'mk-emboss'}>{next}&nbsp;&nbsp;▶</button>
    )}
  </div>
);

// ─── Body: warm void with rivet grid ─────────────────────────────────────
export const MkBody = ({ children, style }) => (
  <div style={{
    flex: 1, position: 'relative', overflow: 'hidden', padding: '20px 28px',
    background: `radial-gradient(ellipse at 50% 0%, rgba(200,74,26,0.06) 0%, transparent 50%), ${mk.bgForge}`,
    display: 'flex', flexDirection: 'column', ...style,
  }}>
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: `radial-gradient(${mk.brassDim} 1px, transparent 1.4px)`, backgroundSize: '24px 24px', opacity: 0.25 }} />
    <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>{children}</div>
  </div>
);

// ─── Cog divider — horizontal brass line with centered cog ───────────────
export const MkDivider = ({ label, color = mk.brassLo }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '8px 0' }}>
    <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${color}, ${color})` }} />
    <MkCog size={14} color={mk.brass} stroke={1.2} />
    {label && <span style={{ fontFamily: mk.mono, fontSize: 9, color: mk.parchDim, letterSpacing: '0.3em', textTransform: 'uppercase' }}>{label}</span>}
    <MkCog size={14} color={mk.brass} stroke={1.2} />
    <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${color}, ${color}, transparent)` }} />
  </div>
);

// ─── Heading: parchment plate, Cinzel, with kicker stamp ─────────────────
export const MkHeading = ({ kicker, title, sub }) => (
  <div style={{ marginBottom: 18 }}>
    {kicker && (
      <div style={{ display: 'inline-block', padding: '3px 10px', marginBottom: 10, border: `1px solid ${mk.crimson}`, background: 'rgba(139,26,26,0.18)', fontFamily: mk.mono, fontSize: 10, color: mk.crimsonHot, letterSpacing: '0.25em', textTransform: 'uppercase' }}>{kicker}</div>
    )}
    <h1 style={{ margin: 0, fontFamily: mk.serif, fontWeight: 700, fontSize: 30, color: mk.parchment, letterSpacing: '0.06em', textTransform: 'uppercase', lineHeight: 1.1 }} className="mk-emboss">{title}</h1>
    {sub && <div style={{ marginTop: 10, fontFamily: mk.body, fontStyle: 'italic', fontSize: 15, color: mk.parchDim, maxWidth: 760, lineHeight: 1.5 }}>{sub}</div>}
  </div>
);

// ─── Mono label ──────────────────────────────────────────────────────────
export const MkLabel = ({ children, color = mk.parchDim }) => (
  <div style={{ fontFamily: mk.mono, fontSize: 10, color, letterSpacing: '0.2em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{children}</div>
);

// ─── Sigil-stamped seal (small round mark) ──────────────────────────────
export const MkSeal = ({ size = 36, label = 'I' }) => (
  <div style={{ width: size, height: size, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto' }}>
    <svg viewBox="0 0 32 32" width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
      <circle cx="16" cy="16" r="14.5" fill="none" stroke={mk.brass} strokeWidth="1" />
      <circle cx="16" cy="16" r="11.5" fill="none" stroke={mk.brassLo} strokeWidth="0.6" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30) * Math.PI / 180;
        const x1 = 16 + Math.cos(a) * 12.5, y1 = 16 + Math.sin(a) * 12.5;
        const x2 = 16 + Math.cos(a) * 14, y2 = 16 + Math.sin(a) * 14;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={mk.brass} strokeWidth="0.8" />;
      })}
    </svg>
    <span style={{ position: 'relative', fontFamily: mk.serif, fontWeight: 700, fontSize: size * 0.4, color: mk.brassHi, letterSpacing: '0.05em' }} className="mk-emboss">{label}</span>
  </div>
);
