import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Camera, Code2, MapPin, Palette } from "lucide-react";

const stats = [
  { value: "8+", label: "Years Experience" },
  { value: "50+", label: "Projects Completed" },
  { value: "3", label: "Skill Areas" },
];

const highlights = [
  {
    icon: Code2,
    label: "Frontend Engineering",
    desc: "Vue.js, React, Angular",
  },
  { icon: Palette, label: "Graphic Design", desc: "Social Media, Branding" },
  { icon: Camera, label: "Photo Editing", desc: "Retouching, Collage" },
];

export default function About() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={sectionRef}
      className="reveal-section py-24 px-6 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span
            className="text-sm font-medium uppercase tracking-widest"
            style={{ color: "oklch(0.65 0.22 200)" }}
          >
            About Me
          </span>
          <h2 className="mt-2 font-display font-bold text-4xl md:text-5xl text-foreground">
            Passion Meets <span className="gradient-text">Expertise</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="surface-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full gradient-button flex items-center justify-center font-display font-bold text-lg"
                  style={{ color: "oklch(0.14 0.015 280)" }}
                >
                  GK
                </div>
                <div>
                  <p className="font-display font-semibold text-lg text-foreground">
                    Gagan Kumar
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Frontend Engineer &amp; Creative Designer
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={14} style={{ color: "oklch(0.65 0.22 200)" }} />
                <span>Kangra, Himachal Pradesh, India</span>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              With over 8 years of experience in frontend development, I've
              built high-performance web applications using Vue.js, React, and
              Angular. Beyond code, I bring a creative edge through graphic
              design for social media platforms (Instagram, Facebook) and
              professional photo editing services.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My unique combination of technical precision and creative vision
              allows me to bridge the gap between design and development,
              delivering digital experiences that are both functional and
              visually compelling.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="surface-card rounded-xl p-4 text-center"
                >
                  <p className="font-display font-bold text-3xl gradient-text">
                    {s.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 leading-tight">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="surface-card rounded-2xl p-6 flex items-start gap-4 group transition-smooth hover:border-primary/30"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-smooth group-hover:scale-110"
                  style={{ background: "oklch(0.72 0.24 280 / 0.15)" }}
                >
                  <h.icon size={22} style={{ color: "oklch(0.72 0.24 280)" }} />
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground">
                    {h.label}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{h.desc}</p>
                </div>
              </div>
            ))}

            <div
              className="rounded-2xl p-6 mt-4"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.24 280 / 0.15), oklch(0.65 0.22 200 / 0.15))",
                border: "1px solid oklch(0.72 0.24 280 / 0.25)",
              }}
            >
              <p className="text-foreground font-medium text-sm leading-relaxed">
                "I believe great software is where technical excellence meets
                thoughtful design. Every pixel and every function matters."
              </p>
              <p className="text-muted-foreground text-xs mt-3">
                — Gagan Kumar
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
