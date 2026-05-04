import { Mail } from "lucide-react";
import { Linkedin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="py-10 px-6 bg-card border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-base gradient-text">
            Gagan Kumar
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            data-ocid="footer.linkedin_link"
            href="https://www.linkedin.com/in/gagan-kumar-b125b560/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-xl flex items-center justify-center surface-card transition-smooth hover:scale-110"
          >
            <Linkedin size={16} style={{ color: "oklch(0.72 0.24 280)" }} />
          </a>
          <a
            data-ocid="footer.email_link"
            href="mailto:87gagankumar@gmail.com"
            aria-label="Email"
            className="w-9 h-9 rounded-xl flex items-center justify-center surface-card transition-smooth hover:scale-110"
          >
            <Mail size={16} style={{ color: "oklch(0.65 0.22 200)" }} />
          </a>
        </div>
      </div>
    </footer>
  );
}
