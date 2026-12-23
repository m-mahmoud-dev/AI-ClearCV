const checks = [
  { title: 'Writing quality', text: 'Unclear sentences, repeated words, grammar and spelling.' },
  { title: 'Professional tone', text: 'Wording that sounds too casual, vague or exaggerated.' },
  { title: 'Missing sections', text: 'Parts employers expect to see, such as skills or dates.' },
  { title: 'Weak descriptions', text: 'Job entries that list duties but not what you achieved.' },
];

export default function WhatWeCheck() {
  return (
    <section id="what-we-check" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-3">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">What we check</h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            You also see what already works, so you know which parts to leave alone.
          </p>
        </div>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-2">
          {checks.map((check) => (
            <div key={check.title}>
              <dt className="text-lg font-semibold">{check.title}</dt>
              <dd className="mt-1.5 leading-relaxed text-muted">{check.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
