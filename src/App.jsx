import ErrorBars from "./components/ErrorBars.jsx";
import Facts from "./components/Facts.jsx";
import Project from "./components/Project.jsx";
import { background, links, projects, skills, speechProjects } from "./data.js";

export default function App() {
  return (
    <>
      <header className="top wrap">
        <a href="#top" className="name">
          Shokri Samara
        </a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href={links.cv}>CV</a>
        </nav>
      </header>

      <main id="top" className="wrap">
        <section className="intro">
          <h1>I build web apps, from the database to the button you press.</h1>
          <p>
            I'm a full stack developer in Jordan. I work with React and Node.js, and I'm open to
            full stack jobs, internships and freelance work.
          </p>
          <div className="actions">
            <a className="button" href={`mailto:${links.email}`}>
              Email me
            </a>
            <a href={links.github}>GitHub</a>
            <a href={links.linkedin}>LinkedIn</a>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          {projects.map((project) => (
            <Project key={project.name} {...project} />
          ))}
        </section>

        <section aria-labelledby="speech-title">
          <h2 id="speech-title">Speech projects, measured</h2>
          <p className="lead">
            The bars show the word error rate: how many words were wrong. Shorter is better.
          </p>
          <div className="speech">
            {speechProjects.map((project) => (
              <article key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <ErrorBars bars={project.bars} />
                <p>{project.result}</p>
                <p className="stack">{project.stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <Facts items={[...background, ...skills]} />
        </section>
      </main>

      <footer className="wrap">
        <p>
          Have a role or a project in mind? Write to{" "}
          <a href={`mailto:${links.email}`}>{links.email}</a>.
        </p>
      </footer>
    </>
  );
}
