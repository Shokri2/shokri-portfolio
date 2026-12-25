export default function ErrorBars({ bars }) {
  const best = Math.min(...bars.map((bar) => bar.value));

  return (
    <dl className="bars">
      {bars.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <span
              className={value === best ? "bar best" : "bar"}
              style={{ width: `${value}%` }}
            />
            {value}%
          </dd>
        </div>
      ))}
    </dl>
  );
}
