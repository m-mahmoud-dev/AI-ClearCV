import UploadLink from './UploadLink.jsx';

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3 sm:px-8">
        <a href="/" className="text-lg font-bold tracking-tight">
          Resume Checker
        </a>
        <nav aria-label="Main" className="flex items-center gap-7">
          <a href="#how-it-works" className="hidden text-sm font-medium text-muted hover:text-ink md:block">
            How it works
          </a>
          <a href="#what-we-check" className="hidden text-sm font-medium text-muted hover:text-ink md:block">
            What we check
          </a>
          <UploadLink />
        </nav>
      </div>
    </header>
  );
}
