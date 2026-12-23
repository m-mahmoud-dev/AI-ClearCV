import { isWeak } from '../utils/score.js';

// One section with its score. Weak sections also say so in words, not only by colour.
export default function ScoreBar({ name, score, feedback }) {
  const weak = isWeak(score);

  return (
    <li>
      <div className="flex items-baseline justify-between gap-4">
        <span className="min-w-0 font-medium">{name}</span>
        <span className="shrink-0 text-sm">
          {weak && <span className="mr-2 font-semibold text-warn">Needs work</span>}
          <span className="font-semibold tabular-nums">{score}</span>
        </span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div
          className={`h-full rounded-full ${weak ? 'bg-warn' : 'bg-brand'}`}
          style={{ width: `${score}%` }}
        />
      </div>
      {feedback && <p className="mt-2 text-sm leading-relaxed text-muted">{feedback}</p>}
    </li>
  );
}
