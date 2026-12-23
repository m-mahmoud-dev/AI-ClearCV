import ScoreBar from '../ScoreBar.jsx';
import Panel from './Panel.jsx';

// Shows the weakest sections first, then the ones that are missing.
export default function SectionScores({ sections, missingSections }) {
  if (sections.length === 0 && missingSections.length === 0) return null;
  const weakestFirst = [...sections].sort((a, b) => a.score - b.score);

  return (
    <Panel title="Your sections">
      <ul className="mt-5 space-y-6">
        {weakestFirst.map((section, index) => (
          <ScoreBar key={index} {...section} />
        ))}
      </ul>
      {missingSections.length > 0 && (
        <div className="mt-7 border-t border-line pt-5">
          <h4 className="font-semibold text-warn">Missing from your CV</h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted">
            {missingSections.map((name, index) => (
              <li key={index}>{name}</li>
            ))}
          </ul>
        </div>
      )}
    </Panel>
  );
}
