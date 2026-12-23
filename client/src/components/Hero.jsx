import SampleReport from './SampleReport.jsx';
import UploadLink from './UploadLink.jsx';

export default function Hero() {
  return (
    <section className="bg-mist">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl sm:leading-tight">
            Find out what is holding your CV back
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Upload your CV and get a score out of 100, a list of its weak sections, and rewritten
            examples you can copy.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <UploadLink size="lg" />
            <p className="text-sm text-muted">PDF or DOCX. No account needed.</p>
          </div>
        </div>
        <SampleReport />
      </div>
    </section>
  );
}
