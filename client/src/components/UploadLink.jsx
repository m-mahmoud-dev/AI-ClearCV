// The "Upload CV" button. It takes the visitor to the upload section.
export default function UploadLink({ size = 'md' }) {
  const sizes = {
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base',
  };

  return (
    <a
      href="#upload"
      className={`inline-block rounded-lg bg-brand font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${sizes[size]}`}
    >
      Upload CV
    </a>
  );
}
