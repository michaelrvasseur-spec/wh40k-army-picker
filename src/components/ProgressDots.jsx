// Simple progress indicator: filled dots for completed steps, empty for the rest.
export default function ProgressDots({ total, done }) {
  return (
    <div className="progress" role="progressbar" aria-valuenow={done} aria-valuemax={total}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < done ? 'dot filled' : 'dot'} />
      ))}
      <span className="progress-text">
        {done} / {total}
      </span>
    </div>
  );
}
