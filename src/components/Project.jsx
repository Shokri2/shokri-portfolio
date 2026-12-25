export default function Project({ name, summary, points, stack, image, alt, demo, code, theme }) {
  return (
    <article className={`project ${theme}`}>
      <div className="project-text">
        <h3>{name}</h3>
        <p>{summary}</p>

        {points.length > 0 && (
          <ul>
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        <p className="tools">{stack}</p>

        <p className="links">
          <a className="button" href={demo} aria-label={`Open ${name}`}>
            Open the site
          </a>
          {code && (
            <a href={code} aria-label={`Read the code of ${name}`}>
              Read the code
            </a>
          )}
        </p>
      </div>

      <a className="shot" href={demo} tabIndex="-1" aria-hidden="true">
        <img src={image} alt={alt} width="1600" height="1000" loading="lazy" />
      </a>
    </article>
  );
}
