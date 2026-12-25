export default function Project({ name, summary, points = [], stack, image, alt, demo, code }) {
  return (
    <article className="project">
      <img src={image} alt={alt} width="1280" height="800" loading="lazy" />

      <div>
        <h3>{name}</h3>
        <p>{summary}</p>

        {points.length > 0 && (
          <ul>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        <p className="stack">{stack}</p>

        <p className="links">
          <a href={demo} aria-label={`Open ${name}`}>
            Open the site
          </a>
          {code && (
            <a href={code} aria-label={`Read the code of ${name}`}>
              Read the code
            </a>
          )}
        </p>
      </div>
    </article>
  );
}
