import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Briefcase, GraduationCap } from "lucide-react";

const timeline = [
  {
    type: "work",
    title: "Frontend Engineer",
    company: "RubicoTech Pvt Ltd",
    period: "Dec 2021 – Nov 2024",
    location: "Dehradun",
    desc: "Led frontend development of enterprise-grade web applications using Vue.js and React. Collaborated with cross-functional teams to deliver scalable, maintainable UI architectures.",
  },
  {
    type: "work",
    title: "Frontend Engineer",
    company: "Inautical Software",
    period: "Apr 2021 – Oct 2021",
    location: "Zirakpur",
    desc: "Developed responsive web interfaces and optimized performance for interactive web applications using modern JavaScript frameworks.",
  },
  {
    type: "work",
    title: "Sr. Web Designer",
    company: "Chandigarh University",
    period: "Mar 2019 – Apr 2021",
    location: "Chandigarh",
    desc: "Designed and maintained institutional web portals. Created visual content and UI components for university digital platforms.",
  },
  {
    type: "work",
    title: "UI Developer",
    company: "Igniva Infotech",
    period: "Apr 2017 – Mar 2019",
    location: "Chandigarh",
    desc: "Built pixel-perfect UI implementations from design mockups. Worked with design teams to ensure consistent cross-browser experiences.",
  },
  {
    type: "work",
    title: "UI Developer & Mobile App Designer",
    company: "Master Software Solutions",
    period: "Jun 2016 – Apr 2017",
    location: "Chandigarh",
    desc: "Developed UI components for web and mobile applications. Designed app interfaces and contributed to UX strategy.",
  },
  {
    type: "education",
    title: "Master of Computer Applications (MCA)",
    company: "Kurukshetra University",
    period: "2010 – 2013",
    location: "Kurukshetra, Haryana",
    desc: "Graduated with a strong foundation in computer science, data structures, algorithms, and software development methodologies.",
  },
];

export default function Experience() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="reveal-section py-24 px-6"
      style={{ background: "oklch(0.16 0.018 280)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span
            className="text-sm font-medium uppercase tracking-widest"
            style={{ color: "oklch(0.65 0.22 200)" }}
          >
            My Journey
          </span>
          <h2 className="mt-2 font-display font-bold text-4xl md:text-5xl text-foreground">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </div>

        <div className="relative">
          <div
            className="absolute left-6 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.72 0.24 280), oklch(0.65 0.22 200) 60%, oklch(0.28 0.02 280))",
            }}
          />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div
                key={item.company + item.period}
                data-ocid={`experience.item.${i + 1}`}
                className="relative pl-16 group"
              >
                <div
                  className="absolute left-4 top-5 w-5 h-5 rounded-full flex items-center justify-center transition-smooth group-hover:scale-125"
                  style={{
                    background:
                      item.type === "work"
                        ? "oklch(0.72 0.24 280)"
                        : "oklch(0.65 0.22 200)",
                    boxShadow:
                      item.type === "work"
                        ? "0 0 12px oklch(0.72 0.24 280 / 0.5)"
                        : "0 0 12px oklch(0.65 0.22 200 / 0.5)",
                  }}
                >
                  {item.type === "work" ? (
                    <Briefcase size={10} className="text-background" />
                  ) : (
                    <GraduationCap size={10} className="text-background" />
                  )}
                </div>

                <div className="surface-card rounded-2xl p-5 transition-smooth">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-display font-semibold text-foreground text-base">
                        {item.title}
                      </h3>
                      <p
                        className="font-medium text-sm"
                        style={{
                          color:
                            item.type === "work"
                              ? "oklch(0.72 0.24 280)"
                              : "oklch(0.65 0.22 200)",
                        }}
                      >
                        {item.company}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{
                          background: "oklch(0.22 0.02 280)",
                          color: "oklch(0.65 0.22 200)",
                        }}
                      >
                        {item.period}
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">
                        {item.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
