const steps = [
  { title: 'Upload your CV', text: 'Choose a PDF or DOCX file from your computer or phone.' },
  { title: 'AI reads it', text: 'It looks at the writing, the structure, and what is missing.' },
  { title: 'Improve it', text: 'Work through the recommendations and copy the rewrites you like.' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-brand pt-5">
              <h3 className="text-lg font-semibold">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
