import DateText from '@/components/DateText';

// Weights the figures named in the entry's `highlights` so they can be found at a glance.
function emphasise(text, highlights = []) {
  const phrase = highlights.find((candidate) => text.includes(candidate));
  if (!phrase) return text;
  const [before, ...rest] = text.split(phrase);
  return (
    <>
      {before}
      <strong className="font-semibold text-ink">{phrase}</strong>
      {rest.join(phrase)}
    </>
  );
}

export default function TimelineItem({ item }) {
  return (
    <article className="relative border-l border-line pb-8 pl-6 last:pb-0 md:pl-8">
      <span aria-hidden="true" className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
      <div className="flex flex-col gap-x-4 md:flex-row md:items-baseline md:justify-between">
        <h3 className="min-w-0 font-display text-xl font-bold text-ink">{item.institution || item.company}</h3>
        <DateText>{item.date}</DateText>
      </div>
      <p className="mb-3 mt-1 text-base font-semibold text-accent">
        {item.role}
        {item.location && <span className="font-normal text-muted"> · {item.location}</span>}
      </p>
      <ul className="max-w-[60ch] space-y-1.5">
        {item.bullets.map((bullet) => (
          <li
            key={bullet}
            className="relative pl-5 text-[0.9375rem] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent before:content-['']"
          >
            {emphasise(bullet, item.highlights)}
          </li>
        ))}
      </ul>
    </article>
  );
}
