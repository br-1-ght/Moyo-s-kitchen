import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, AlertCircle } from "lucide-react";
import { z } from "zod";
import { Reveal } from "@/components/Reveal";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[+\d\s\-()]+$/, "Only digits, spaces, +, -, () are allowed"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be under 1000 characters"),
});
type ContactValues = z.infer<typeof contactSchema>;
type FieldErrors = Partial<Record<keyof ContactValues, string>>;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Moyo's Kitchen" },
      { name: "description", content: "Get in touch with Moyo's Kitchen. Visit our Lagos restaurant, call us, or send a message. We're here for you." },
      { property: "og:title", content: "Contact Moyo's Kitchen" },
      { property: "og:description", content: "Call, WhatsApp, or visit us in Victoria Island, Lagos." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [values, setValues] = useState<ContactValues>({ name: "", email: "", phone: "", message: "" });

  const update = (k: keyof ContactValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactValues;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      setSent(false);
      return;
    }
    // Validated payload (result.data) — safe to send.
    setErrors({});
    setSent(true);
    setValues({ name: "", email: "", phone: "", message: "" });
  };

  const waMessage = encodeURIComponent("Hi Moyo's Kitchen, I'd like to place an order.");

  return (
    <>
      <section className="container-px mx-auto max-w-7xl pt-40 pb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Get in touch</span>
        <h1 className="mt-3 font-display text-5xl font-bold leading-[1.02] text-balance sm:text-6xl md:text-7xl">
          Let's <span className="italic text-primary">talk food.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Reservations, catering, partnerships, or just to say hi — we love hearing from you.
        </p>
      </section>

      <section className="container-px mx-auto max-w-7xl pb-24">
        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-3xl bg-accent p-8 text-accent-foreground shadow-card sm:p-10">
              <h2 className="font-display text-2xl font-bold">Reach us directly</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <Info icon={MapPin} label="Visit">12 Akin Adesola Street, Victoria Island, Lagos</Info>
                <Info icon={Phone} label="Call">+234 800 MOYO KIT</Info>
                <Info icon={Mail} label="Email">hello@moyoskitchen.com</Info>
                <Info icon={Clock} label="Hours">Mon–Fri 10am–10pm · Sat 11am–11pm · Sun 12pm–9pm</Info>
              </ul>

              <a
                href={`https://wa.me/2348000000000?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="h-full rounded-3xl bg-card p-8 shadow-card sm:p-10"
            >
              <h2 className="font-display text-2xl font-bold">Send a message</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" value={values.name} onChange={update("name")} error={errors.name} maxLength={100} />
                <Field label="Email" name="email" type="email" value={values.email} onChange={update("email")} error={errors.email} maxLength={255} />
                <Field label="Phone" name="phone" value={values.phone} onChange={update("phone")} error={errors.phone} maxLength={20} className="sm:col-span-2" />
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    maxLength={1000}
                    value={values.message}
                    onChange={update("message")}
                    aria-invalid={!!errors.message}
                    className={`mt-2 w-full rounded-2xl border bg-background p-4 text-sm outline-none transition focus:ring-2 focus:ring-primary/20 ${
                      errors.message ? "border-destructive" : "border-border focus:border-primary"
                    }`}
                  />
                  <div className="mt-1 flex items-center justify-between">
                    {errors.message ? (
                      <p className="flex items-center gap-1 text-xs text-destructive"><AlertCircle className="h-3 w-3" />{errors.message}</p>
                    ) : <span />}
                    <span className="text-xs text-muted-foreground">{values.message.length}/1000</span>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition hover:bg-primary"
              >
                <Send className="h-4 w-4" /> {sent ? "Sent — thank you!" : "Send message"}
              </button>
            </form>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <motion.div className="mt-10 overflow-hidden rounded-3xl shadow-card">
            <iframe
              title="Moyo's Kitchen location"
              src="https://www.google.com/maps?q=Victoria+Island+Lagos&output=embed"
              className="h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </Reveal>
      </section>
    </>
  );
}

function Field({
  label, name, type = "text", className = "", value, onChange, error, maxLength,
}: {
  label: string; name: string; type?: string; className?: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string; maxLength?: number;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        aria-invalid={!!error}
        className={`mt-2 w-full rounded-full border bg-background px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-primary/20 ${
          error ? "border-destructive" : "border-border focus:border-primary"
        }`}
      />
      {error && <p className="mt-1 flex items-center gap-1 text-xs text-destructive"><AlertCircle className="h-3 w-3" />{error}</p>}
    </div>
  );
}

function Info({ icon: Icon, label, children }: { icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/20 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-accent-foreground/60">{label}</div>
        <div className="mt-1 text-sm text-accent-foreground/90">{children}</div>
      </div>
    </li>
  );
}
