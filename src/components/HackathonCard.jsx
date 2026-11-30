import DateText from '@/components/DateText';
import Tags from '@/components/Tags';

export default function HackathonCard({ hackathon }) {
  return (
    <article className="flex h-full flex-col border border-line bg-surface p-5 md:p-6">
      <div className="flex flex-col items-start lg:flex-row lg:items-baseline lg:justify-between lg:gap-4">
        <h3 className="font-display text-lg font-bold text-ink">{hackathon.name}</h3>
        <DateText>{hackathon.date}</DateText>
      </div>
      <p className="mb-3 mt-1 text-sm font-semibold text-accent">Partner: {hackathon.partner}</p>
      <p className="mb-4 grow text-[0.9375rem] leading-relaxed text-muted">{hackathon.metrics}</p>
      <Tags items={hackathon.techStack} />
    </article>
  );
}
