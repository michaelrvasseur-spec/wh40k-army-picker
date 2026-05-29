import { useState } from 'react';

const MAX_SWAPS = 2;

export default function CriteriaConfirmation({ config, criteria, setCriteria, next, back }) {
  // Which criterion IDs are currently being edited (showing a text input).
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

  return (
    <section className="screen">
      <h2>Confirm your criteria</h2>
      <p className="lead">
        These are the six factors you&apos;ll judge each army on. Swap up to{' '}
        {MAX_SWAPS} for your own wording if something doesn&apos;t fit your event.
      </p>

      <ul className="criteria-list">
        {criteria.map((c) => {
          const isSwapped = c.label !== defaultLabel(c.id);
          const isEditing = editing[c.id];
          const atLimit = swappedCount >= MAX_SWAPS && !isSwapped;

          return (
            <li key={c.id} className="criteria-row">
              {isEditing ? (
                <input
                  type="text"
                  autoFocus
                  value={c.label}
                  onChange={(e) => updateLabel(c.id, e.target.value)}
                  onBlur={() => setEditing((s) => ({ ...s, [c.id]: false }))}
                />
              ) : (
                <span className={isSwapped ? 'criteria-name swapped' : 'criteria-name'}>
                  {c.label}
                </span>
              )}

              <span className="criteria-actions">
                {isSwapped && (
                  <button className="link-btn" onClick={() => reset(c.id)}>
                    Reset
                  </button>
                )}
                <button
                  className="link-btn"
                  disabled={atLimit}
                  title={atLimit ? `You can swap at most ${MAX_SWAPS} criteria` : undefined}
                  onClick={() => setEditing((s) => ({ ...s, [c.id]: true }))}
                >
                  {isSwapped ? 'Edit' : 'Swap'}
                </button>
              </span>
            </li>
          );
        })}
      </ul>

      <div className="actions">
        <button className="btn-outline" onClick={back}>
          Back
        </button>
        <button
          className="btn-primary"
          onClick={next}
          disabled={criteria.some((c) => c.label.trim().length === 0)}
        >
          Looks good
        </button>
      </div>
    </section>
  );
}
