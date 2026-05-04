import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Calendar } from "lucide-react";

const projects = [
  {
    name: "Agrete",
    period: "2022 – 2024",
    category: "Ministry Platform",
    description:
      "A comprehensive digital platform for ministry operations, featuring multi-role dashboards, document management, and real-time data visualization for government initiatives.",
    tags: ["Vue.js", "TypeScript", "REST APIs"],
    color: "oklch(0.72 0.24 280)",
  },
  {
    name: "Virtual Combine",
    period: "2022",
    category: "Interactive Chat",
    description:
      "An interactive chat and collaboration platform with real-time messaging, file sharing, and team workspace features designed for remote teams.",
    tags: ["React", "WebSocket", "Node.js"],
    color: "oklch(0.65 0.22 200)",
  },
  {
    name: "YM360",
    period: "2021",
    category: "Resource Hub",
    description:
      "A digital resource hub for youth ministry, offering structured curriculum, media assets, and community engagement tools for church organizations.",
    tags: ["Vue.js", "CMS", "Tailwind CSS"],
    color: "oklch(0.7 0.18 155)",
  },
  {
    name: "Capitolis",
    period: "2020 – 2021",
    category: "Financial Solutions",
    description:
      "A financial technology platform providing portfolio optimization tools, risk analytics, and capital markets solutions for institutional investors.",
    tags: ["Angular", "D3.js", "TypeScript"],
    color: "oklch(0.65 0.2 25)",
  },
];

export default function Projects() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="reveal-section py-24 px-6 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span
            className="text-sm font-medium uppercase tracking-widest"
            style={{ color: "oklch(0.65 0.22 200)" }}
          >
            Portfolio
          </span>
          <h2 className="mt-2 font-display font-bold text-4xl md:text-5xl text-foreground">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.name}
              data-ocid={`projects.item.${i + 1}`}
              className="group surface-card rounded-2xl p-6 flex flex-col gap-4 transition-smooth hover:scale-[1.02] hover:-translate-y-1 relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl transition-smooth opacity-60 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, ${project.color}, oklch(0.65 0.22 200))`,
                }}
              />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-xs px-2.5 py-0.5 rounded-full font-medium"
                      style={{
                        background: `${project.color.replace(")", " / 0.15)")}`,
                        color: project.color,
                      }}
                    >
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    {project.name}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground flex-shrink-0">
                  <Calendar size={12} />
                  <span>{project.period}</span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full"
                    style={{
                      background: "oklch(0.22 0.02 280)",
                      color: "oklch(0.65 0.22 200)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
