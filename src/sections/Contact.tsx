import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Reveal } from "@/components/Reveal";
import { personal, socials } from "@/data/portfolio";
import { cn } from "@/utils/cn";

type Status = "idle" | "sending" | "sent" | "error";

const initialForm = { name: "", email: "", message: "" };

// Formspree delivers the message — this is the ID of your form (the slug right
// after https://formspree.io/f/). Set VITE_FORMSPREE_ID in a .env file to
// override it, e.g. when you point the site at a different form.
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || "xzdnkwnw";
const FORMSPREE_ENDPOINT = `https://formspree.io/f/${FORMSPREE_ID}`;

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Partial<typeof initialForm>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const gotchaRef = useRef<HTMLInputElement>(null);

  const set =
    (key: keyof typeof initialForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      setErrors((err) => ({ ...err, [key]: undefined }));
    };

  const validate = (): boolean => {
    const next: Partial<typeof initialForm> = {};
    if (!form.name.trim()) next.name = "Required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Invalid email.";
    if (form.message.trim().length < 10) next.message = "Too short.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || status === "sending") return;

    if (!FORMSPREE_ID || FORMSPREE_ID === "yourFormId") {
      setError(
        "Form isn't connected yet — add your Formspree form ID in src/sections/Contact.tsx."
      );
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError(null);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio message from ${form.name}`,
          _gotcha: gotchaRef.current?.value ?? "",
        }),
      });

      if (res.ok) {
        setStatus("sent");
        return;
      }

      let detail = "Something went wrong. Please try again.";
      try {
        const data = (await res.json()) as {
          errors?: { message?: string }[];
        };
        const messages = (data.errors ?? [])
          .map((err) => err.message)
          .filter((msg): msg is string => Boolean(msg));
        if (messages.length) detail = messages.join(" ");
      } catch {
        // non-JSON error body — keep the generic message
      }
      setError(detail);
      setStatus("error");
    } catch {
      setError("Network error — check your connection and try again.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-t border-ink/20 sm:scroll-mt-24">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-12 min-[400px]:px-5 sm:gap-10 sm:px-8 sm:py-16 md:grid-cols-2">
        <Reveal className="min-w-0">
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Contact</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">
            Replies within 24 hours.
          </p>

          <a
            href={`mailto:${personal.email}`}
            className="group mt-6 flex items-center justify-between gap-3 border-y border-ink/20 py-4"
          >
            <span className="min-w-0 flex-1 break-all text-sm font-medium text-ink min-[400px]:text-[15px]">
              {personal.email}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-ink/60 underline-offset-4 hover:text-ink hover:underline"
              >
                {s.label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <div className="border border-ink/20 bg-card p-5 min-[400px]:p-6 sm:p-7">
            {status === "sent" ? (
              <div className="flex min-h-[260px] flex-col items-start justify-center sm:min-h-[300px]">
                <CheckCircle2 className="h-8 w-8 text-emerald-700" />
                <h3 className="mt-4 font-display text-2xl text-ink min-[400px]:text-3xl">
                  Sent.
                </h3>
                <p className="mt-2 text-sm text-ink/65">
                  Thanks — I&apos;ll reply soon.
                </p>
                <Button
                  variant="outline"
                  className="mt-6 w-full min-[400px]:w-auto"
                  onClick={() => {
                    setForm(initialForm);
                    setError(null);
                    setStatus("idle");
                  }}
                >
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-4">
                {/* Formspree honeypot — bots fill it, humans never see it */}
                <input
                  ref={gotchaRef}
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0 space-y-1.5">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={set("name")}
                      className={cn(errors.name && "border-destructive")}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">{errors.name}</p>
                    )}
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={set("email")}
                      className={cn(errors.email && "border-destructive")}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive">{errors.email}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="What would you like to build?"
                    value={form.message}
                    onChange={set("message")}
                    className={cn(errors.message && "border-destructive")}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive">{errors.message}</p>
                  )}
                </div>
                {error && (
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-destructive">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                <Button
                  type="submit"
                  className="w-full sm:w-auto"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Sending
                    </>
                  ) : (
                    "Send message"
                  )}
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
