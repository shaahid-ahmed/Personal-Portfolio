"use client";

import { useSyncExternalStore } from 'react';

// The chosen project role lives in the address (?role=ml), so a filtered view can be shared.
const CHANGE = 'rolechange';

function subscribe(onChange) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener('popstate', onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

const readSlug = () => new URLSearchParams(window.location.search).get('role');
const serverSlug = () => null;

function addressFor(slug) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set('role', slug);
  else url.searchParams.delete('role');
  return url;
}

export function useRoleSlug() {
  return useSyncExternalStore(subscribe, readSlug, serverSlug);
}

// Changes the filter in place; used by the filter buttons.
export function setRole(slug) {
  window.history.replaceState(null, '', addressFor(slug));
  window.dispatchEvent(new Event(CHANGE));
}

// Changes the filter and travels to the projects; Back returns to where the reader was.
export function showRole(slug) {
  const url = addressFor(slug);
  // The new entry carries the fragment, so the router keeps it in the shared address.
  url.hash = 'projects';
  window.history.pushState(null, '', url);
  window.dispatchEvent(new Event(CHANGE));
  window.location.replace('#projects');
}
