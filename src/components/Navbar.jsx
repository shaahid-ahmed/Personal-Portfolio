"use client";

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { CloseIcon, GitHubIcon, MenuIcon } from '@/components/Icons';

// In page order. Contact is the header button on wide screens.
const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'projects', label: 'Projects' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'publications', label: 'Publications' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

// The section whose heading has most recently passed the upper part of the screen.
function useCurrentSection() {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    let frame = 0;

    function measure() {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let next = null;
      for (const { id } of sections) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) next = id;
      }

      // Short final sections never reach the line, so settle them at the page end.
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd && next) {
        const target = window.location.hash.slice(1);
        const element = sections.some(({ id }) => id === target) && document.getElementById(target);
        const visible = element && element.getBoundingClientRect().top >= 0;
        next = visible ? target : sections[sections.length - 1].id;
      }
      setCurrent(next);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, []);

  return current;
}

export default function Navbar({ githubUrl }) {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);
  const buttonRef = useRef(null);
  const current = useCurrentSection();
  // Away from the home page (the 404), section links have to travel back to it.
  const home = usePathname() === '/' ? '' : '/';

  useEffect(() => {
    if (!isOpen) return undefined;

    function onKeyDown(event) {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      buttonRef.current?.focus();
    }
    function onPointerDown(event) {
      if (!headerRef.current?.contains(event.target)) setIsOpen(false);
    }
    const wide = window.matchMedia('(min-width: 64em)');
    function onWide(event) {
      if (event.matches) setIsOpen(false);
    }

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      wide.removeEventListener('change', onWide);
    };
  }, [isOpen]);

  function onBlur(event) {
    const next = event.relatedTarget;
    if (next && !event.currentTarget.contains(next)) setIsOpen(false);
  }

  function onClick(event) {
    if (event.target.closest('a')) setIsOpen(false);
  }

  return (
    <header
      ref={headerRef}
      onBlur={onBlur}
      onClick={onClick}
      className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper"
    >
      <nav aria-label="Main" className="shell flex min-h-16 flex-wrap items-center gap-x-2">
        <a
          href={`${home}#top`}
          aria-label="SAN. Back to top"
          className="mr-auto inline-flex min-h-[44px] min-w-[44px] items-center font-display text-xl font-bold tracking-tight text-ink hover:text-accent"
        >
          SAN.
        </a>

        <ul className="hidden items-center lg:flex">
          {sections.slice(0, -1).map(({ id, label }) => (
            <li key={id}>
              <a
                href={`${home}#${id}`}
                aria-current={current === id ? 'location' : undefined}
                className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-muted decoration-2 transition-colors hover:text-accent aria-[current]:text-accent aria-[current]:underline"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent min-[22.5em]:px-2 lg:ml-3"
        >
          <GitHubIcon />
          <span className="sr-only min-[22.5em]:not-sr-only">GitHub</span>
        </a>

        <a
          href={`${home}#contact`}
          aria-current={current === 'contact' ? 'location' : undefined}
          className="btn btn-primary px-3 sm:px-4"
        >
          Contact
        </a>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="site-menu"
          aria-label="Menu"
          className="-mr-2 inline-flex h-[44px] w-[44px] items-center justify-center text-ink hover:text-accent lg:hidden"
        >
          {isOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
        </button>

        <div
          id="site-menu"
          hidden={!isOpen}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto overscroll-contain border-b border-line bg-paper shadow-[0_12px_24px_-12px_rgb(var(--ink)/0.25)] lg:hidden"
        >
          <ul className="shell grid py-2 sm:grid-cols-3">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`${home}#${id}`}
                  aria-current={current === id ? 'location' : undefined}
                  className="flex min-h-11 items-center text-[0.9375rem] font-medium text-muted decoration-2 hover:text-accent aria-[current]:text-accent aria-[current]:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
