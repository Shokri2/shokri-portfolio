const WORDS = Array.from({ length: 100 }, (_, index) => index);

// One square per word. A half square covers values such as 29.5.
export default function WrongWords({ bars }) {
  const best = Math.min(...bars.map((bar) => bar.value));

  return (
    <div className="words">
      {bars.map(({ label, value }) => (
        <figure key={label} className={value === best ? "best" : undefined}>
          <div className="grid" role="img" aria-label={`${label}: ${value} of 100 words wrong`}>
            {WORDS.map((index) => (
              <i key={index} style={{ "--wrong": Math.min(1, Math.max(0, value - index)) }} />
            ))}
          </div>
          <figcaption>
            <strong>{value}</strong> {label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
