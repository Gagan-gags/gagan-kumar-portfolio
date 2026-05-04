import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Check, Copy, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
type FormErrors = Partial<FormState>;

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText("87gagankumar@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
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
            Get In Touch
          </span>
          <h2 className="mt-2 font-display font-bold text-4xl md:text-5xl text-foreground">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Ready to bring your project to life? Drop me a message and I'll get
            back to you soon.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <div className="surface-card rounded-2xl p-5 flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.72 0.24 280 / 0.15)" }}
              >
                <Phone size={18} style={{ color: "oklch(0.72 0.24 280)" }} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                  Phone
                </p>
                {["7807536625", "7087500964"].map((num) => (
                  <a
                    key={num}
                    href={`tel:${num}`}
                    className="block text-sm font-medium text-foreground hover:text-primary transition-smooth"
                  >
                    {num}
                  </a>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-2xl p-5 flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.72 0.24 280 / 0.15)" }}
              >
                <Mail size={18} style={{ color: "oklch(0.72 0.24 280)" }} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                  Email
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href="mailto:87gagankumar@gmail.com"
                    className="text-sm font-medium text-foreground hover:text-primary transition-smooth truncate"
                  >
                    87gagankumar@gmail.com
                  </a>
                  <button
                    type="button"
                    data-ocid="contact.copy_email_button"
                    onClick={copyEmail}
                    className="flex-shrink-0 p-1 rounded transition-smooth hover:text-primary"
                    aria-label="Copy email"
                  >
                    {copied ? (
                      <Check
                        size={12}
                        style={{ color: "oklch(0.7 0.18 155)" }}
                      />
                    ) : (
                      <Copy size={12} />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-5 flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.72 0.24 280 / 0.15)" }}
              >
                <Linkedin size={18} style={{ color: "oklch(0.72 0.24 280)" }} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                  LinkedIn
                </p>
                <a
                  href="https://www.linkedin.com/in/gagan-kumar-b125b560/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
                >
                  gagan-kumar-b125b560
                </a>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-5 flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "oklch(0.72 0.24 280 / 0.15)" }}
              >
                <MapPin size={18} style={{ color: "oklch(0.72 0.24 280)" }} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                  Location
                </p>
                <p className="text-sm font-medium text-foreground">
                  Kangra, Himachal Pradesh
                </p>
              </div>
            </div>

            <div
              className="rounded-2xl p-5 text-sm text-muted-foreground leading-relaxed"
              style={{
                background: "oklch(0.72 0.24 280 / 0.08)",
                border: "1px solid oklch(0.72 0.24 280 / 0.2)",
              }}
            >
              Available for freelance projects and full-time opportunities.
              Typically respond within 24 hours.
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6">
            {submitted ? (
              <div
                data-ocid="contact.success_state"
                className="h-full flex flex-col items-center justify-center text-center py-8 gap-4"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "oklch(0.72 0.24 280 / 0.15)" }}
                >
                  <Check size={28} style={{ color: "oklch(0.72 0.24 280)" }} />
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground">
                  Message Received!
                </h3>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Thank you! Please also reach out directly at{" "}
                  <a
                    href="mailto:87gagankumar@gmail.com"
                    className="text-primary hover:underline"
                  >
                    87gagankumar@gmail.com
                  </a>{" "}
                  for a faster response.
                </p>
                <button
                  type="button"
                  data-ocid="contact.send_another_button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialForm);
                  }}
                  className="mt-2 text-sm gradient-text hover:opacity-80 transition-smooth"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="text-xs text-muted-foreground mb-1.5 block"
                      htmlFor="contact-name"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      data-ocid="contact.name_input"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="Your name"
                      className={`w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm placeholder:text-muted-foreground outline-none border transition-smooth focus:border-primary ${
                        errors.name ? "border-destructive" : "border-border"
                      }`}
                    />
                    {errors.name && (
                      <p
                        data-ocid="contact.name_field_error"
                        className="text-xs text-destructive mt-1"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      className="text-xs text-muted-foreground mb-1.5 block"
                      htmlFor="contact-email"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      data-ocid="contact.email_input"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm placeholder:text-muted-foreground outline-none border transition-smooth focus:border-primary ${
                        errors.email ? "border-destructive" : "border-border"
                      }`}
                    />
                    {errors.email && (
                      <p
                        data-ocid="contact.email_field_error"
                        className="text-xs text-destructive mt-1"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    className="text-xs text-muted-foreground mb-1.5 block"
                    htmlFor="contact-subject"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    data-ocid="contact.subject_input"
                    type="text"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder="Project inquiry"
                    className={`w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm placeholder:text-muted-foreground outline-none border transition-smooth focus:border-primary ${
                      errors.subject ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.subject && (
                    <p
                      data-ocid="contact.subject_field_error"
                      className="text-xs text-destructive mt-1"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    className="text-xs text-muted-foreground mb-1.5 block"
                    htmlFor="contact-message"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    data-ocid="contact.message_textarea"
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tell me about your project..."
                    className={`w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm placeholder:text-muted-foreground outline-none border transition-smooth focus:border-primary resize-none ${
                      errors.message ? "border-destructive" : "border-border"
                    }`}
                  />
                  {errors.message && (
                    <p
                      data-ocid="contact.message_field_error"
                      className="text-xs text-destructive mt-1"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  data-ocid="contact.submit_button"
                  className="w-full gradient-button py-3.5 rounded-xl font-semibold text-sm transition-smooth hover:scale-[1.02] hover:shadow-elevated"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
