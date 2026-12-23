// The white box around each part of the report.
export default function Panel({ title, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-line bg-white p-6 sm:p-8 ${className}`}>
      {title && <h3 className="text-lg font-bold">{title}</h3>}
      {children}
    </section>
  );
}
