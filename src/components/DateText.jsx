// A date range uses an en dash and only ever breaks between its two ends.
export default function DateText({ children, className = '' }) {
  const [start, end] = children.split(' - ');
  const part = 'inline-block whitespace-nowrap';

  return (
    <span className={`max-w-full shrink-0 font-mono text-sm tabular-nums text-muted ${className}`}>
      <span className={part}>
        {start}
        {end && ' –'}
      </span>
      {end && (
        <>
          {' '}
          <span className={part}>{end}</span>
        </>
      )}
    </span>
  );
}
