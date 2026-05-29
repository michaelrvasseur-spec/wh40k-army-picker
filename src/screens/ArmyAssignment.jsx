import { useState } from 'react';
import ProgressDots from '../components/ProgressDots';

// One screen per criterion: a forced choice of which army wins it. No ties.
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
    if (step + 1 < total) {
      setStep(step + 1);
    } else {
      next();
    }
  };

  const goBack = () => (step === 0 ? back() : setStep(step - 1));
  const selected = session.assignments[current.id];

  return (
    <section className="screen">
      <ProgressDots total={total} done={step} />
      <p className="step-label">
        Criterion {step + 1} of {total}
      </p>
      <h2>
        On <em>{current.label}</em>, which army wins?
      </h2>
      <p className="lead">Force the call — no ties. Go with your gut for this event.</p>

      <div className="choice-grid">
        {config.armies.labels.map((_, i) => (
          <button
            key={i}
            className={selected === i ? 'choice-card selected' : 'choice-card'}
            onClick={() => choose(i)}
          >
            {armyName(i)}
          </button>
        ))}
      </div>

      <div className="actions">
        <button className="btn-outline" onClick={goBack}>
          Back
        </button>
      </div>
    </section>
  );
}
