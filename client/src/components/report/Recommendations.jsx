import CopyButton from '../CopyButton.jsx';
import Panel from './Panel.jsx';

export default function Recommendations({ items }) {
  if (items.length === 0) return null;
  const asText = items
    .map(({ title, detail }, index) => `${index + 1}. ${title}\n${detail}`)
    .join('\n\n');

  return (
    <Panel title="What to do next">
      <p className="mt-1 text-sm text-muted">Most important first</p>
      <ol className="mt-5 space-y-5">
        {items.map((item, index) => (
          <li key={index} className="grid grid-cols-[1.5rem_1fr] gap-x-2">
            <span className="font-bold text-brand tabular-nums">{index + 1}.</span>
            <div className="min-w-0">
              <h4 className="font-semibold">{item.title}</h4>
              <p className="mt-1 leading-relaxed text-muted">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6">
        <CopyButton text={asText} label="Copy the list" />
      </div>
    </Panel>
  );
}
