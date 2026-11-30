import { Fragment } from 'react';
import Image from 'next/image';
import { GitHubIcon, LinkedInIcon, MailIcon } from '@/components/Icons';
import RoleLink from '@/components/RoleLink';

// Splits the name into letters while keeping each word unbreakable.
function TypedName({ text }) {
  const words = text.split(' ');
  // A letter's turn is its position in the whole string, so each space takes a beat too.
  const starts = words.map((_, w) => (w === 0 ? 0 : words.slice(0, w).join(' ').length + 1));

  return (
    <span aria-hidden="true">
      {words.map((word, w) => (
        <Fragment key={w}>
          {w > 0 && ' '}
          <span className="inline-block">
            {Array.from(word).map((letter, i) => (
              <span key={i} className="type-char" style={{ '--i': starts[w] + i }}>
                {letter}
              </span>
            ))}
            {w === words.length - 1 && (
              <span className="type-cursor text-accent" style={{ '--i': text.length }}>_</span>
            )}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

// The tagline as written, with each role phrase linking to its projects.
function Tagline({ text, roles }) {
  const pattern = new RegExp(`(${roles.map((role) => role.phrase).join('|')})`);

  return text.split(pattern).map((part) => {
    const role = roles.find((candidate) => candidate.phrase === part);
    return role ? <RoleLink key={part} slug={role.slug} phrase={part} /> : part;
  });
}

export default function Hero({ data, roles }) {
  return (
    <section
      id="top"
      className="relative isolate flex w-full md:min-h-[min(72svh,41rem)] md:items-center"
    >
      <div className="absolute inset-x-0 top-16 -z-10 h-56 md:bottom-0 md:h-auto">
        <Image src="/beach.jpg" alt="" fill sizes="100vw" loading="eager" className="object-cover object-[center_15%]" />
        <div className="hero-wash absolute inset-0" />
      </div>

      <div className="shell pb-12 pt-60 md:pb-16 md:pt-28">
        <h1
          aria-label={data.name}
          className="mb-5 max-w-[13ch] break-words font-display text-[clamp(2rem,11vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-ink md:text-[clamp(3.5rem,7vw,5rem)]"
        >
          <TypedName text={`${data.name}.`} />
        </h1>

        <p className="mb-8 max-w-[34ch] text-lg font-medium leading-relaxed text-ink md:text-xl">
          <Tagline text={data.tagline} roles={roles} />
        </p>

        <ul className="flex flex-wrap gap-2 sm:gap-3">
          <li>
            <a href={data.github} target="_blank" rel="noreferrer" className="btn btn-primary px-3 sm:px-5">
              <GitHubIcon />
              GitHub
            </a>
          </li>
          <li>
            <a href={data.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary px-3 sm:px-5">
              <LinkedInIcon />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${data.email}`} className="btn btn-secondary px-3 sm:px-5">
              <MailIcon />
              Email
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
