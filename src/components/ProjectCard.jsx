import DateText from '@/components/DateText';
import Tags from '@/components/Tags';
import { ExternalIcon, StarIcon } from '@/components/Icons';

const linkClass =
  'inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong hover:underline';

export default function ProjectCard({ project }) {
  return (
    <article
      className={`flex h-full flex-col border bg-surface px-5 pb-2 pt-5 md:px-6 md:pb-3 md:pt-6 ${
        project.featured ? 'border-accent/60' : 'border-line'
      }`}
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <h3 className="min-w-0 flex-1 basis-40 font-display text-xl font-bold text-ink">
          {/* A larger pointer target for the repository; keyboard users have the link below. */}
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
              className="hover:text-accent hover:underline"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        {project.featured && (
          <span className="shrink-0 border border-accent/30 bg-tint px-2 py-1 text-xs font-semibold text-accent-strong">
            Featured
          </span>
        )}
      </div>
      <p className="mb-4 grow text-[0.9375rem] leading-relaxed text-muted">{project.description}</p>
      <Tags items={project.techStack} className="mb-4" />
      <div className="flex flex-wrap items-center gap-x-5 border-t border-line pt-2">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`GitHub: ${project.title}`}
            className={linkClass}
          >
            GitHub
            <ExternalIcon size={14} />
          </a>
        ) : (
          <span className="inline-flex min-h-11 items-center text-sm text-muted">Private repository</span>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Live demo: ${project.title}`}
            className={linkClass}
          >
            Live demo
            <ExternalIcon size={14} />
          </a>
        )}
        <span className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-x-4">
          {project.stars > 0 && (
            <span className="flex items-center gap-1 font-mono text-sm tabular-nums text-muted">
              <StarIcon size={14} />
              {project.stars}
              <span className="sr-only"> GitHub stars</span>
            </span>
          )}
          <DateText>{project.date}</DateText>
        </span>
      </div>
    </article>
  );
}
