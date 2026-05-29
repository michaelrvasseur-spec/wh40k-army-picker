export default function Landing({ config, next }) {
  return (
    <section className="screen">
      <h2>Which army should you bring?</h2>
      <p className="lead">
        You own two armies. This tool helps you decide which to bring to your next
        event — not by guessing, but by surfacing how you actually weight what
        matters to you right now.
      </p>
      <ol className="how-it-works">
        <li>Name the two armies you&apos;re choosing between.</li>
        <li>Confirm the criteria you&apos;ll judge them on.</li>
        <li>Call the winner of each criterion, head to head.</li>
        <li>Rank what matters most through a quick best–worst exercise.</li>
        <li>Get a weighted scorecard showing which army wins, and why.</li>
      </ol>
      <button className="btn-primary" onClick={next}>
        Get started
      </button>
    </section>
  );
}
