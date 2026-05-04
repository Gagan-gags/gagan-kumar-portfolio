import { useScrollReveal } from "@/hooks/useScrollReveal";

const skillGroups = [
  {
    category: "Frontend",
    color: "oklch(0.72 0.24 280)",
    skills: [
      { name: "Vue.js", level: 95 },
      { name: "React", level: 90 },
      { name: "Angular", level: 85 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 95 },
      { name: "HTML5", level: 98 },
      { name: "CSS3 / SCSS", level: 95 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Bootstrap", level: 88 },
      { name: "jQuery", level: 85 },
    ],
  },
  {
    category: "Design",
    color: "oklch(0.65 0.22 200)",
    skills: [
      { name: "Figma", level: 88 },
      { name: "Adobe Photoshop", level: 92 },
      { name: "WordPress", level: 80 },
    ],
  },
  {
    category: "Tools & Other",
    color: "oklch(0.7 0.18 155)",
    skills: [
      { name: "Git / GitHub", level: 88 },
      { name: "Client Communication", level: 95 },
    ],
  },
];

function SkillBar({
  name,
  level,
  color,
}: {
  name: string;
  level: number;
  color: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${level}%`,
            background: `linear-gradient(90deg, ${color}, oklch(0.65 0.22 200))`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="reveal-section py-24 px-6 bg-background"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span
            className="text-sm font-medium uppercase tracking-widest"
            style={{ color: "oklch(0.65 0.22 200)" }}
          >
            Expertise
          </span>
          <h2 className="mt-2 font-display font-bold text-4xl md:text-5xl text-foreground">
            Skills &amp; <span className="gradient-text">Proficiency</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="surface-card rounded-2xl p-6 space-y-5"
            >
              <div className="flex items-center gap-3 pb-2 border-b border-border">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    background: group.color,
                    boxShadow: `0 0 8px ${group.color}`,
                  }}
                />
                <h3 className="font-display font-bold text-lg text-foreground">
                  {group.category}
                </h3>
              </div>
              <div className="space-y-4">
                {group.skills.map((sk) => (
                  <SkillBar
                    key={sk.name}
                    name={sk.name}
                    level={sk.level}
                    color={group.color}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
