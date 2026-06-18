import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import {
  About,
  Skills,
  Experience,
  Projects,
  Certifications,
  Contact,
  Footer,
} from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sivasakthi S | AI & Data Analyst Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Sivasakthi S — AI & Data Science student and Data Analyst aspirant skilled in Python, SQL, Power BI, Machine Learning and Visualization.",
      },
      { property: "og:title", content: "Sivasakthi S | AI & Data Analyst Portfolio" },
      {
        property: "og:description",
        content:
          "Turning data into actionable insights through AI, Machine Learning, and Analytics.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
