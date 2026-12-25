import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { profile } from "../data.js";
import { ease } from "../ease.js";
import LinkButtons from "./LinkButtons.jsx";
import Portrait from "./Portrait.jsx";

export default function Hero() {
  const words = ["full stack"];
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] overflow-hidden pt-28 pb-16 flex items-center"
    >
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-6xl w-full items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground"
          >
            <span className="text-primary">~/shokri</span>
            <span>$ whoami</span>
            <span className="caret text-primary">_</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground"
          >
            Hi, I'm {profile.name}
          </motion.p>
          <h1 className="font-display mt-3 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl font-extrabold tracking-tight">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease }}
              className="block"
            >
              I build
            </motion.span>
            <span className="block">
              {words.map((w, i) => (
                <motion.span
                  key={w}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42 + i * 0.1, duration: 0.7, ease }}
                  className="mr-[0.25em] inline-block text-primary"
                >
                  {w}
                </motion.span>
              ))}
            </span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7, ease }}
              className="block text-foreground/90"
            >
              web apps
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.7, ease }}
              className="block text-foreground/60"
            >
              and AI agents.
            </motion.span>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, ease }}
          >
            <p className="mt-7 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground">
              <span className="text-foreground font-medium">
                {profile.title} | {profile.stack}.
              </span>{" "}
              {profile.tagline}
            </p>
            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <MapPin size={14} className="text-primary" /> Based in {profile.location}
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:brightness-110"
              >
                View projects{" "}
                <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
              </a>
              <LinkButtons />
            </div>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease }}
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  );
}
