export default function Tags({ items, className = '' }) {
  return (
    <ul aria-label="Technologies" className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="bg-tint px-2 py-1 font-mono text-xs text-accent-strong [font-variant-ligatures:none]">
          {item}
        </li>
      ))}
    </ul>
  );
}
