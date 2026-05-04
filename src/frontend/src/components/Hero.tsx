import { ArrowDown } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Hero() {
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = badgeRef.current;
    if (!el) return;
    el.classList.add("animate-fade-in");
  }, []);

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.14 0.015 280) 0%, oklch(0.18 0.06 290) 30%, oklch(0.16 0.05 220) 70%, oklch(0.14 0.015 280) 100%)",
          backgroundSize: "400% 400%",
          animation: "gradient-shift 8s ease infinite",
        }}
      />

      <div
        className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "oklch(0.72 0.24 280)" }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: "oklch(0.65 0.22 200)" }}
      />

      <div className="absolute inset-0 -z-10 opacity-10">
        <img
          src="/assets/generated/hero-abstract.dim_1200x700.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-slide-up">
        <span
          ref={badgeRef}
          className="inline-block mb-6 px-4 py-1.5 rounded-full text-xs font-medium border"
          style={{
            borderColor: "oklch(0.72 0.24 280 / 0.4)",
            color: "oklch(0.72 0.24 280)",
            background: "oklch(0.72 0.24 280 / 0.12)",
          }}
        >
          8+ Years of Experience
        </span>

        <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-4 text-foreground">
          Gagan <span className="gradient-text">Kumar</span>
        </h1>

        <p className="text-xl sm:text-2xl md:text-3xl font-display font-medium mb-6 gradient-text">
          Frontend Engineer &amp; Creative Designer
        </p>

        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Crafting high-performance web experiences and stunning visual designs.
          Specialized in Vue.js, React &amp; Angular with a creative eye for
          graphic design and photo editing.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            data-ocid="hero.view_work_button"
            onClick={() => scrollTo("#projects")}
            className="gradient-button px-8 py-3.5 rounded-xl font-semibold text-base transition-smooth hover:scale-105 hover:shadow-elevated"
          >
            View My Work
          </button>
          <button
            type="button"
            data-ocid="hero.contact_button"
            onClick={() => scrollTo("#contact")}
            className="px-8 py-3.5 rounded-xl font-semibold text-base border transition-smooth hover:bg-card hover:scale-105"
            style={{
              borderColor: "oklch(0.65 0.22 200 / 0.5)",
              color: "oklch(0.65 0.22 200)",
            }}
          >
            Get In Touch
          </button>
        </div>
      </div>

      <button
        type="button"
        data-ocid="hero.scroll_down_button"
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth animate-bounce"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} />
      </button>
    </section>
  );
}
