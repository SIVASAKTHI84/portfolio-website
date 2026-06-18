import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-6xl scroll-mt-20 px-6 py-24 ${className}`}>
      <div className="mb-12">
        <span className="font-display text-sm font-semibold uppercase tracking-widest text-gradient">
          {eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{title}</h2>
        <div className="mt-4 h-1 w-20 rounded-full bg-gradient-primary" />
      </div>
      {children}
    </section>
  );
}
