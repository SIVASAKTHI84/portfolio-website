import { Download, Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <img
        src={heroBg}
        alt=""
        aria-hidden
        width={1280}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />

      <div className="relative mx-auto w-full max-w-6xl px-6">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-block rounded-full border border-primary/30 bg-secondary/40 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur">
            AI & Data Science Student · Data Analyst Aspirant
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-tight sm:text-6xl md:text-7xl">
            Hi, I'm <span className="text-gradient">Sivasakthi S</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Turning data into actionable insights through AI, Machine Learning,
            and Analytics.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button asChild variant="hero" size="lg">
              <a href="/Sivasakthi_S_Resume.pdf" download>
                <Download /> Download Resume
              </a>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <a href="#contact">
                <Mail /> Contact Me
              </a>
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href="https://github.com/SIVASAKTHI84"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/60 text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-foreground"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/siva-sakthi-b11834283"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/60 text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-foreground"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
