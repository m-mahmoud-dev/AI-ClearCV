import { describeScore } from '../../utils/score.js';
import Panel from './Panel.jsx';

export default function ScoreSummary({ score, summary }) {
  return (
    <Panel className="grid items-center gap-x-10 gap-y-5 md:grid-cols-[auto_1fr]">
      <p className="whitespace-nowrap">
        <span className="text-7xl font-bold tracking-tight">{score}</span>
        <span className="ml-1.5 text-xl text-muted">/ 100</span>
      </p>
      <div>
        <h3 className="text-xl font-bold">{describeScore(score)}</h3>
        <p className="mt-1.5 max-w-prose leading-relaxed text-muted">{summary}</p>
      </div>
    </Panel>
  );
}
