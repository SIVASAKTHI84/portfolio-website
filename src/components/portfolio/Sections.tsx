import {
  Briefcase,
  GraduationCap,
  Award,
  Recycle,
  Music,
  Mail,
  Github,
  Linkedin,
  Cpu,
  Database,
  BarChart3,
} from "lucide-react";
import { Section } from "./Section";

const skills = [
  "Python",
  "SQL",
  "MySQL",
  "Power BI",
  "Excel",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "HTML",
  "CSS",
  "GitHub",
];

const experience = [
  { company: "Futurewise", role: "Data Engineer Intern" },
  { company: "Futurewise", role: "Machine Learning Intern" },
  { company: "Svasti Tech", role: "Artificial Intelligence Intern" },
];

const projects = [
  {
    icon: Recycle,
    title: "Smart Waste Sorting System",
    desc: "Automated waste classification using Computer Vision.",
    tags: ["YOLO", "VGG16", "Computer Vision"],
  },
  {
    icon: Music,
    title: "Facial Expression Based Music Recommendation",
    desc: "Emotion detection and music recommendation powered by Deep Learning.",
    tags: ["Deep Learning", "Emotion Detection", "Python"],
  },
];

const certifications = [
  "AI Master Class Certificate – Python (HackerRank)",
  "IBM Introduction to Cloud",
  "AWS Cloud Foundation",
  "IBM Generative AI",
];

export function About() {
  return (
    <Section id="about" eyebrow="Get to know me" title="About Me">
      <div className="grid gap-8 md:grid-cols-3">
        <p className="text-lg leading-relaxed text-muted-foreground md:col-span-2">
          Final-year B.Tech (Honors) Artificial Intelligence and Data Science
          student with skills in Python, SQL, Power BI, Machine Learning, Data
          Analysis, and Visualization. Passionate about solving real-world
          problems using data-driven approaches.
        </p>
        <div className="grid gap-4">
          {[
            { icon: Cpu, label: "AI & Machine Learning" },
            { icon: Database, label: "Data Engineering & SQL" },
            { icon: BarChart3, label: "Analytics & Visualization" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-xl border border-border bg-card/60 p-4 shadow-card"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
                <item.icon className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="What I work with" title="Skills & Tools">
      <div className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <span
            key={s}
            className="rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-medium shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-foreground"
          >
            {s}
          </span>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Where I've worked" title="Experience">
      <div className="relative space-y-6 border-l border-border pl-8">
        {experience.map((e, i) => (
          <div key={i} className="relative">
            <span className="absolute -left-[41px] grid h-8 w-8 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow">
              <Briefcase className="h-4 w-4" />
            </span>
            <div className="rounded-xl border border-border bg-card/60 p-5 shadow-card">
              <h3 className="font-display text-lg font-semibold">{e.role}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{e.company}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="Things I've built" title="Featured Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
          >
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-primary opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
              <p.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {p.desc}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-primary/30 bg-secondary/40 px-3 py-1 text-xs text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Continuous learning" title="Certifications">
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((c) => (
          <div
            key={c}
            className="flex items-center gap-4 rounded-xl border border-border bg-card/60 p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/50"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
              <Award className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium">{c}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" eyebrow="Let's connect" title="Get In Touch">
      <div className="rounded-2xl border border-border bg-card/60 p-8 text-center shadow-card sm:p-12">
        <GraduationCap className="mx-auto h-10 w-10 text-gradient" />
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          I'm open to internships and entry-level roles in Data Analytics, AI,
          and Machine Learning. Feel free to reach out!
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:sakthisiva7330@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-4 w-4" /> sakthisiva7330@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/siva-sakthi-b11834283"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-primary/50"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a
            href="https://github.com/SIVASAKTHI84"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-primary/50"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <p className="text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Sivasakthi S · Built with React & Tailwind CSS
      </p>
    </footer>
  );
}
