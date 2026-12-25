import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import { profile } from "./data.js";

export default function App() {
  return (
    <div className="relative min-h-[100dvh]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-xs text-muted-foreground md:flex-row md:justify-between md:px-8">
          <span>
            {profile.name} · {profile.title}
          </span>
          <span>Built with React · {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
