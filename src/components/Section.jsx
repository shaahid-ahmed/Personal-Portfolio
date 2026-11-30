export default function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="w-full">
      <div className="mb-6 flex items-center gap-4">
        <h2 id={`${id}-title`} className="min-w-0 font-display text-[clamp(1.25rem,7vw,1.5rem)] font-bold text-ink md:text-3xl">
          {title}
        </h2>
        <div aria-hidden="true" className="h-px min-w-0 flex-1 bg-line" />
      </div>
      {children}
    </section>
  );
}
