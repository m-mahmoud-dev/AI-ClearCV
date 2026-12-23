import CopyButton from '../CopyButton.jsx';
import Panel from './Panel.jsx';

// Marks placeholders such as [number of users], which the visitor has to fill in.
function TextWithPlaceholders({ text }) {
  return text.split(/(\[[^\]]+\])/).map((piece, index) =>
    piece.startsWith('[') ? (
      <mark key={index} className="rounded bg-warn/10 px-1 font-medium text-warn">
        {piece}
      </mark>
    ) : (
      piece
    )
  );
}

function Rewrite({ section, original, improved, reason }) {
  return (
    <li className="border-t border-line pt-6">
      <h4 className="font-semibold">{section}</h4>
      <div className="mt-3 grid gap-x-10 gap-y-4 md:grid-cols-2">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted">Your text</p>
          <p dir="auto" className="mt-1 leading-relaxed text-muted">
            {original}
          </p>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-brand">Stronger version</p>
          <p dir="auto" className="mt-1 leading-relaxed">
            <TextWithPlaceholders text={improved} />
          </p>
          <div className="mt-3">
            <CopyButton text={improved} description={`stronger version for ${section}`} />
          </div>
        </div>
      </div>
      {reason && <p className="mt-4 text-sm leading-relaxed text-muted">Why: {reason}</p>}
    </li>
  );
}

export default function Rewrites({ items }) {
  if (items.length === 0) return null;
  const hasPlaceholders = items.some(({ improved }) => /\[[^\]]+\]/.test(improved));

  return (
    <Panel title="Rewritten examples">
      <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted">
        Check that each one is true before you use it.
        {hasPlaceholders && ' Replace the parts in [brackets] with your own facts.'}
      </p>
      <ul className="mt-6 space-y-7">
        {items.map((item, index) => (
          <Rewrite key={index} {...item} />
        ))}
      </ul>
    </Panel>
  );
}
