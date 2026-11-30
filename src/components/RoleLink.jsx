"use client";

import { showRole } from '@/hooks/useRoleFilter';

export default function RoleLink({ slug, phrase }) {
  function onClick(event) {
    // Leave "open in new tab" and similar to the browser.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showRole(slug);
  }

  return (
    <a
      href={`?role=${slug}#projects`}
      onClick={onClick}
      aria-label={`${phrase} projects`}
      className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
    >
      {phrase}
    </a>
  );
}
