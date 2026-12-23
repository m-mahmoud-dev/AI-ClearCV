import Panel from './Panel.jsx';

// Used for both strengths and weaknesses.
export default function PointList({ title, items, emptyText }) {
  return (
    <Panel title={title}>
      {items.length === 0 ? (
        <p className="mt-3 text-muted">{emptyText}</p>
      ) : (
        <ul className="mt-4 list-disc space-y-2.5 pl-5 leading-relaxed marker:text-muted">
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
