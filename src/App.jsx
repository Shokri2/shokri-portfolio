import Booking from "./components/Booking.jsx";
import Facts from "./components/Facts.jsx";
import Project from "./components/Project.jsx";
import WrongWords from "./components/WrongWords.jsx";
import { background, links, projects, skills, speechProjects } from "./data.js";

export default function App() {
  return (
    <>
      <div className="hero" id="top">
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

        <section className="intro wrap">
          <div>
            <h1>I build web apps, from the button you press to the database.</h1>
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
          </div>
          <Booking />
        </section>
      </div>

      <main>
        <section id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title" className="wrap">
            Projects
          </h2>
          {projects.map((project) => (
            <Project key={project.name} {...project} />
          ))}
        </section>

        <section className="speech" aria-labelledby="speech-title">
          <div className="wrap">
            <h2 id="speech-title">Out of 100 words, how many are wrong?</h2>
            <p className="lead">
              Two speech projects, each measured against an existing model. Fewer filled
              squares is better.
            </p>
            <div className="speech-list">
              {speechProjects.map((project) => (
                <article key={project.name}>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <WrongWords bars={project.bars} />
                  <p>{project.result}</p>
                  <p className="tools">{project.stack}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="wrap" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <Facts items={[...background, ...skills]} />
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p>Have a role or a project in mind?</p>
          <a href={`mailto:${links.email}`}>{links.email}</a>
        </div>
      </footer>
    </>
  );
}
