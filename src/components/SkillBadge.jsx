export default function SkillBadge({ skill }) {
  return (
    <li className="border border-line bg-surface px-3 py-1.5 font-mono text-sm text-ink [font-variant-ligatures:none]">
      {skill}
    </li>
  );
}
