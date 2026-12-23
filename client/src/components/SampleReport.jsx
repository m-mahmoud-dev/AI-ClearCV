import ScoreBar from './ScoreBar.jsx';

// Invented data, only here to show visitors what a report looks like.
const sections = [
  { name: 'Contact details', score: 95 },
  { name: 'Work experience', score: 58 },
  { name: 'Skills', score: 74 },
];

export default function SampleReport() {
  return (
    <figure className="rounded-2xl border border-line bg-white p-6 shadow-lg shadow-ink/5 sm:p-8">
      <figcaption className="text-sm text-muted">Example report</figcaption>
      <p className="mt-2">
        <span className="text-6xl font-bold tracking-tight tabular-nums">72</span>
        <span className="ml-1 text-lg text-muted">/ 100</span>
      </p>

      <ul className="mt-6 space-y-4 text-sm">
        {sections.map((section) => (
          <ScoreBar key={section.name} {...section} />
        ))}
      </ul>

      <div className="mt-7 border-t border-line pt-5 text-sm leading-relaxed">
        <p className="font-semibold">Suggested rewrite</p>
        <p className="mt-2 text-muted line-through">Responsible for customer support.</p>
        <p className="mt-1">
          Answered about 40 customer requests a day and cut the average reply time from 6 hours to 2.
        </p>
      </div>
    </figure>
  );
}
