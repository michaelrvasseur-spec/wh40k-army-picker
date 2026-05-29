import { mk, mkBase, MkCog, MkTopBar, MkDivider, MkStamped } from '../mech';

// Two intentional layers: a Mechanicus skin (headline, cog motif, CTA) over a
// clearly separated plain-English parchment inset that says what this actually
// is, in no jargon. Logic: the CTA advances the flow via `next`.
export default function Landing({ next }) {
  return (
    <div style={mkBase}>
      <MkTopBar step={0} total={5} title="Supplicant Threshold" refCode="CLG-IV / GATEWAY" forge="ARCHIVE M.41" />

      <div style={{
        flex: 1, position: 'relative', overflow: 'hidden',
        background: `radial-gradient(ellipse at 50% -10%, rgba(200,74,26,0.14) 0%, transparent 55%), ${mk.bgForge}`,
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: `radial-gradient(${mk.brassDim} 1px, transparent 1.4px)`, backgroundSize: '24px 24px', opacity: 0.22 }} />

        <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 40px', gap: 16, textAlign: 'center' }}>

          {/* ── Layer 1 · Mechanicus skin ── */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', width: 96, height: 96, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,74,26,0.22) 0%, transparent 70%)' }} />
            <MkCog size={64} color={mk.brass} stroke={0.9} glow />
            <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MkCog size={30} color={mk.crimsonHot} stroke={1.1} glow />
            </div>
          </div>

          <div style={{ fontFamily: mk.mono, fontSize: 11, color: mk.crimsonHot, letterSpacing: '0.42em', textTransform: 'uppercase' }}>// THE OMNISSIAH ATTENDS YOUR PETITION</div>

          <h1 style={{ margin: 0, fontFamily: mk.serif, fontWeight: 800, fontSize: 46, color: mk.parchment, letterSpacing: '0.06em', textTransform: 'uppercase', lineHeight: 1.04, maxWidth: 900 }} className="mk-emboss">
            Submit to the<br />
            <span style={{ color: mk.bgParchHi }} className="mk-glow">Calculus-Logi</span>
          </h1>

          <p style={{ margin: 0, fontFamily: mk.body, fontStyle: 'italic', fontSize: 16, color: mk.parchDim, maxWidth: 620, lineHeight: 1.5 }}>
            Approach the cogitator, supplicant. Lay two formations before the machine-spirit and it
            shall render an optimal deployment — sanctified by sacred arithmetic, free of the flesh&apos;s doubt.
          </p>

          <button onClick={next} style={{
            marginTop: 2, padding: '14px 36px', cursor: 'pointer',
            border: `2px solid ${mk.crimsonHot}`, borderLeft: `6px solid ${mk.crimsonHot}`, borderRight: `6px solid ${mk.crimsonHot}`,
            background: 'linear-gradient(180deg, rgba(200,74,26,0.32) 0%, rgba(139,26,26,0.12) 100%)',
            color: mk.bgParchHi, fontFamily: mk.serif, fontWeight: 700, fontSize: 16, letterSpacing: '0.3em', textTransform: 'uppercase',
            boxShadow: `inset 0 0 26px rgba(200,74,26,0.28), ${mk.crimsonGlow}`,
            display: 'flex', alignItems: 'center', gap: 14,
          }} className="mk-glow">
            <MkCog size={16} color={mk.bgParchHi} stroke={1.4} />
            Begin the Calculus
            <span style={{ fontFamily: mk.serif }}>▶</span>
          </button>

          <MkDivider label="TRANSLATION FOR THE UNINITIATED" />

          {/* ── Layer 2 · Plain-English readout (no jargon) ── */}
          <MkStamped style={{
            maxWidth: 660, width: '100%',
            background: `linear-gradient(180deg, ${mk.bgParchHi} 0%, ${mk.bgParch} 55%, ${mk.bgParchLo} 100%)`,
            border: `1px solid ${mk.brassLo}`, padding: '18px 26px', textAlign: 'left',
          }} color={mk.brass}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ width: 9, height: 9, background: mk.crimson, animation: 'mkPulse 1.6s ease-in-out infinite' }} />
              <span style={{ fontFamily: mk.mono, fontSize: 10, color: mk.inkMid, letterSpacing: '0.24em', textTransform: 'uppercase' }}>Plain readout · what this actually is</span>
            </div>
            <p style={{ margin: 0, fontFamily: mk.body, fontSize: 16, color: mk.inkDark, lineHeight: 1.55 }}>
              Can&apos;t decide which army to bring to your next event? This tool walks you through a
              structured decision exercise — weigh what actually matters to you, compare your armies
              honestly, and get a clear recommendation.
            </p>
            <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid rgba(90,63,21,0.35)', display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
              {[
                ['01', 'Name two armies'],
                ['02', 'Pick a winner per criterion'],
                ['03', 'Rank what matters'],
                ['04', 'Get a recommendation'],
              ].map(([n, t]) => (
                <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: mk.mono, fontSize: 11, color: mk.crimson, letterSpacing: '0.1em', fontWeight: 700 }}>{n}</span>
                  <span style={{ fontFamily: mk.body, fontSize: 14, color: mk.inkMid, lineHeight: 1.3 }}>{t}</span>
                </div>
              ))}
              <div style={{ flex: 1 }} />
              <span style={{ fontFamily: mk.mono, fontSize: 11, color: mk.inkMid, letterSpacing: '0.18em', textTransform: 'uppercase', whiteSpace: 'nowrap', padding: '4px 10px', border: `1px solid ${mk.brassLo}`, background: 'rgba(90,63,21,0.10)' }}>≈ 3 min</span>
            </div>
          </MkStamped>
        </div>
      </div>
    </div>
  );
}
