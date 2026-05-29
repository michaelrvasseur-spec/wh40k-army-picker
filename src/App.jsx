import { useState } from 'react';
import { config } from './config';
import { createSession } from './lib/session';
import Landing from './screens/Landing';
import ArmySelection from './screens/ArmySelection';
import CriteriaConfirmation from './screens/CriteriaConfirmation';
import ArmyAssignment from './screens/ArmyAssignment';
import BWSWeighting from './screens/BWSWeighting';
import Output from './screens/Output';

const SCREENS = ['landing', 'armies', 'criteria', 'assignment', 'weighting', 'output'];

export default function App() {
  const [screen, setScreen] = useState(0);
  const [session, setSession] = useState(() => createSession(config));
  // Working copy of criteria for label display. Swaps on the confirmation screen
  // change labels only — the IDs (which all logic keys on) never change.
  const [criteria, setCriteria] = useState(() => config.criteria.map((c) => ({ ...c })));

  const next = () => setScreen((s) => Math.min(s + 1, SCREENS.length - 1));
  const back = () => setScreen((s) => Math.max(s - 1, 0));
  const restart = () => {
    setSession(createSession(config));
    setCriteria(config.criteria.map((c) => ({ ...c })));
    setScreen(0);
  };

  const common = { config, session, setSession, criteria, setCriteria, next, back };

  return (
    <div className="app">
      <header className="app-header">
        <span className="logo" aria-hidden="true" />
        <h1>{config.title}</h1>
      </header>
      <main className="app-main">
        {screen === 0 && <Landing {...common} />}
        {screen === 1 && <ArmySelection {...common} />}
        {screen === 2 && <CriteriaConfirmation {...common} />}
        {screen === 3 && <ArmyAssignment {...common} />}
        {screen === 4 && <BWSWeighting {...common} />}
        {screen === 5 && <Output {...common} restart={restart} />}
      </main>
    </div>
  );
}
