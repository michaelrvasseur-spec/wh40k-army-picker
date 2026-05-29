import { useState } from 'react';
import ProgressDots from '../components/ProgressDots';

// One screen per BWS set: pick the criterion that matters MOST and the one that
// matters LEAST for this event. Most and least cannot be the same criterion.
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
      // Most and least are mutually exclusive — clear the other if it collides.
      const other = kind === 'most' ? 'least' : 'most';
      if (updated[other] === id) updated[other] = null;
      return {
        ...prev,
        bws_responses: { ...prev.bws_responses, [set.set_id]: updated },
      };
    });
  };

  const complete = response.most != null && response.least != null;

  const advance = () => {
    if (step + 1 < total) setStep(step + 1);
    else next();
  };
  const goBack = () => (step === 0 ? back() : setStep(step - 1));

  return (
    <section className="screen">
      <ProgressDots total={total} done={step} />
      <p className="step-label">
        Set {step + 1} of {total}
      </p>
      <h2>For this event, which matters most — and which least?</h2>
      <p className="lead">Pick one most-important and one least-important from these four.</p>

      <table className="bws-table">
        <thead>
          <tr>
            <th className="bws-th-most">Most</th>
            <th>Criterion</th>
            <th className="bws-th-least">Least</th>
          </tr>
        </thead>
        <tbody>
          {set.criteria_ids.map((id) => (
            <tr key={id}>
              <td className="bws-radio">
                <input
                  type="radio"
                  name={`${set.set_id}-most`}
                  checked={response.most === id}
                  onChange={() => setResponse('most', id)}
                  aria-label={`${labelOf(id)} matters most`}
                />
              </td>
              <td className="bws-criterion">{labelOf(id)}</td>
              <td className="bws-radio">
                <input
                  type="radio"
                  name={`${set.set_id}-least`}
                  checked={response.least === id}
                  onChange={() => setResponse('least', id)}
                  aria-label={`${labelOf(id)} matters least`}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="actions">
        <button className="btn-outline" onClick={goBack}>
          Back
        </button>
        <button className="btn-primary" onClick={advance} disabled={!complete}>
          {step + 1 < total ? 'Next set' : 'See results'}
        </button>
      </div>
    </section>
  );
}
