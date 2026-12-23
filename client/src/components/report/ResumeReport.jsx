import { useEffect, useRef } from 'react';
import PointList from './PointList.jsx';
import Recommendations from './Recommendations.jsx';
import Rewrites from './Rewrites.jsx';
import ScoreSummary from './ScoreSummary.jsx';
import SectionScores from './SectionScores.jsx';

// The dashboard with the full result of one analysis.
export default function ResumeReport({ fileName, analysis, onReset }) {
  const headingRef = useRef(null);

  // The report replaces the upload form, so take the visitor to its top.
  useEffect(() => {
    headingRef.current.focus({ preventScroll: true });
    headingRef.current.scrollIntoView();
  }, []);

  return (
    <div className="break-words">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="scroll-mt-28 text-3xl font-bold tracking-tight outline-none"
          >
            Your CV report
          </h2>
          <p className="mt-1 text-muted">{fileName}</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer rounded-lg border border-brand bg-white px-4 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          Check another CV
        </button>
      </div>

      <div className="mt-8 space-y-5">
        <ScoreSummary score={analysis.score} summary={analysis.summary} />
        <div className="grid gap-5 md:grid-cols-2">
          <PointList
            title="Strengths"
            items={analysis.strengths}
            emptyText="The AI did not name any strengths."
          />
          <PointList
            title="Weaknesses"
            items={analysis.weaknesses}
            emptyText="The AI did not name any weaknesses."
          />
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <Recommendations items={analysis.recommendations} />
          <SectionScores sections={analysis.sections} missingSections={analysis.missingSections} />
        </div>
        <Rewrites items={analysis.rewrites} />
      </div>
    </div>
  );
}
