export default function FilterBar({ options, activeFilter, setActiveFilter }) {
  return (
    <div role="group" aria-label="Filter projects by role" className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={activeFilter === option}
          onClick={() => setActiveFilter(option)}
          className="btn border-line bg-surface px-4 text-muted hover:border-accent hover:text-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-white"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
