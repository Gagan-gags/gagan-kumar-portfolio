import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Camera, Code2, Layout, Palette } from "lucide-react";
import type React from "react";

const services = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building fast, accessible, and responsive web applications with modern frameworks and best practices.",
    tools: ["Vue.js", "React", "Angular", "TypeScript", "Tailwind CSS"],
    color: "oklch(0.72 0.24 280)",
    bg: "oklch(0.72 0.24 280 / 0.12)",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description:
      "Eye-catching social media posts and brand visuals for Instagram, Facebook, and beyond.",
    tools: ["Figma", "Adobe Photoshop", "Canva", "Illustrator"],
    color: "oklch(0.65 0.22 200)",
    bg: "oklch(0.65 0.22 200 / 0.12)",
  },
  {
    icon: Camera,
    title: "Photo Editing & Retouching",
    description:
      "Professional photo retouching, color grading, and enhancement to make every image shine.",
    tools: ["Adobe Photoshop", "Lightroom", "Color Grading"],
    color: "oklch(0.7 0.18 155)",
    bg: "oklch(0.7 0.18 155 / 0.12)",
  },
  {
    icon: Layout,
    title: "PSD Collage Templates",
    description:
      "Photo collage templates and scrapbook storyboard designs in PSD format, ready for customization.",
    tools: ["Photoshop PSD", "Smart Objects", "Layer Masks"],
    color: "oklch(0.65 0.2 25)",
    bg: "oklch(0.65 0.2 25 / 0.12)",
  },
];

export default function Services() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={sectionRef}
      className="reveal-section py-24 px-6"
      style={{ background: "oklch(0.16 0.018 280)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span
            className="text-sm font-medium uppercase tracking-widest"
            style={{ color: "oklch(0.65 0.22 200)" }}
          >
            What I Do
          </span>
          <h2 className="mt-2 font-display font-bold text-4xl md:text-5xl text-foreground">
            My <span className="gradient-text">Services</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="group relative surface-card rounded-2xl p-6 flex flex-col gap-4 transition-smooth hover:scale-105 hover:-translate-y-1"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${svc.color}, oklch(0.65 0.22 200))`,
                  padding: "1px",
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite:
                    "exclude" as React.CSSProperties["maskComposite"],
                }}
              />

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-smooth group-hover:scale-110"
                style={{ background: svc.bg }}
              >
                <svc.icon size={22} style={{ color: svc.color }} />
              </div>

              <div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {svc.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {svc.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {svc.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ background: svc.bg, color: svc.color }}
                  >
                    {tool}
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
