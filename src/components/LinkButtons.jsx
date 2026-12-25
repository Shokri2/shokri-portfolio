import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data.js";

export default function LinkButtons({ size = "md" }) {
  const { github, linkedin, email, cv } = profile.links;
  const items = [
    { href: github, label: "GitHub", icon: Github, id: "github" },
    { href: linkedin, label: "LinkedIn", icon: Linkedin, id: "linkedin" },
    { href: email ? `mailto:${email}` : "", label: "Email", icon: Mail, id: "email" },
    { href: cv, label: "CV", icon: FileText, id: "cv" },
  ].filter((i) => i.href);
  return (
    <div className="flex flex-wrap gap-3">
      {items.map(({ href, label, icon: Icon, id }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noreferrer"
          className={`group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 text-sm transition hover:border-primary hover:text-primary ${size === "lg" ? "px-6 py-3.5 text-base" : "px-4 py-2"}`}
        >
          <Icon size={size === "lg" ? 18 : 16} /> {label}
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      ))}
    </div>
  );
}
