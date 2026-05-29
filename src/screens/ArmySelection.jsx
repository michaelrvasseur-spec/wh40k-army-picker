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
    <section className="screen">
      <h2>Name your armies</h2>
      <p className="lead">Enter the two armies you own and are choosing between.</p>

      <div className="fields">
        {session.army_names.map((name, i) => (
          <label key={i} className="field">
            <span className="field-label">Army {i + 1}</span>
            <input
              type="text"
              value={name}
              placeholder={config.armies.labels[i]}
              onChange={(e) => setName(i, e.target.value)}
            />
          </label>
        ))}
      </div>

      <div className="actions">
        <button className="btn-outline" onClick={back}>
          Back
        </button>
        <button className="btn-primary" onClick={next} disabled={!allNamed}>
          Continue
        </button>
      </div>
    </section>
  );
}
