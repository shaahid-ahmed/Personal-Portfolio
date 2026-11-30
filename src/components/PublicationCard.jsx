import DateText from '@/components/DateText';
import { ExternalIcon } from '@/components/Icons';

export default function PublicationCard({ pub }) {
  return (
    <a
      href={pub.url}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col border border-line bg-surface p-5 transition-colors hover:border-accent md:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="min-w-0 font-display text-lg font-bold text-ink decoration-2 underline-offset-4 group-hover:text-accent group-hover:underline">
          {pub.title}
        </h3>
        <ExternalIcon size={20} className="mt-1 shrink-0 text-accent" />
      </div>
      <p className="mb-3 mt-2 grow text-sm leading-relaxed text-muted">{pub.venue}</p>
      <p className="flex flex-wrap gap-x-4">
        <DateText>{pub.date}</DateText>
        {pub.doi && <span className="break-all font-mono text-sm text-muted">DOI {pub.doi}</span>}
      </p>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
