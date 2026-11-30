import Link from 'next/link';

export const metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="shell flex min-h-screen flex-col items-start justify-center gap-4 focus-visible:outline-none"
    >
      <h1 className="font-display text-4xl font-bold">Page not found</h1>
      <p className="text-muted">There is nothing at this address.</p>
      <Link href="/" className="btn btn-primary">
        Back to the portfolio
      </Link>
    </main>
  );
}
