import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { email, socialLinks } from "@/components/data/data";
import { FluidAnchor, FluidButton } from "@/components/FluidControls";
import { RuleDraw, SplitText } from "@/components/MotionPrimitives";
import { FLUID_STAGGER, pickSpring, useReducedMotion } from "@/motion";
import BrandMonogram from "@/components/BrandMonogram";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string; // honeypot
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const ContactSection = () => {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "mailto">("idle");
  const [feedback, setFeedback] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const resetTimerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const snappySpring = pickSpring("snappy", reduceMotion);
  const smoothSpring = pickSpring("smooth", reduceMotion);
  const bouncySpring = pickSpring("bouncy", reduceMotion);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".contact-grid-bg", {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        ".contact-spotlight-iris",
        { scale: 0.72, opacity: 0.35 },
        {
          scale: 1.04,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            end: "top 40%",
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, [reduceMotion]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please include a short message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.company) return; // Honeypot tripped — silently ignore bots

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!CONTACT_ENDPOINT) {
      const subj = encodeURIComponent(form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
      );
      setStatus("mailto");
      setFeedback(
        "No backend form endpoint (VITE_CONTACT_ENDPOINT) is configured yet — opening your email client with this draft instead.",
      );
      window.location.href = `mailto:${email}?subject=${subj}&body=${body}`;
      return;
    }

    setStatus("sending");
    setFeedback("");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || "Portfolio Inquiry",
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status}).`);
      }

      setStatus("sent");
      setFeedback("Message sent successfully. Thanks for reaching out — I will reply soon.");
      setForm({ name: "", email: "", subject: "", message: "", company: "" });
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = window.setTimeout(() => setStatus("idle"), 3200);
    } catch {
      setStatus("error");
      setFeedback(
        `Could not deliver the message automatically. Please email me directly at ${email}.`,
      );
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="contact-section">
      <div className="contact-grid-bg" aria-hidden="true" />
      <div className="contact-spotlight-iris" aria-hidden="true" />
      <div className="section-shell contact-shell">
        <div className="section-kicker-row">
          <span className="section-kicker">06 / CONNECT WITH SAI MOHITH</span>
          <RuleDraw />
          <span className="section-meta-tag">AVAILABLE FOR FULL-TIME ROLES</span>
        </div>

        <div className="contact-composition">
          <div className="contact-headline-col">
            <div className="contact-brand-row">
              <BrandMonogram variant="seal" />
            </div>
            <h2 className="contact-display">
              <span className="contact-line-1">
                <SplitText text="Let’s build" mode="words" onViewport stagger={0.05} />
              </span>
              <span className="contact-line-2">
                <SplitText
                  text="something reliable"
                  mode="words"
                  onViewport
                  delay={0.14}
                  italicWords={["reliable"]}
                  stagger={0.05}
                />
              </span>
              <span className="contact-line-3">
                <SplitText text="together." mode="words" onViewport delay={0.14} stagger={0.04} />
              </span>
            </h2>

            <p className="contact-copy contact-copy-lead">
              I’m Sai Mohith Kappala—open to Full-Stack Developer and Software Engineer
              opportunities. If you’re hiring, collaborating on a build, or want to talk systems,
              send a note or reach out directly.
            </p>

            <div className="contact-cta-group">
              <FluidAnchor
                href={`mailto:${email}`}
                className="contact-email-btn"
                magnetic={0.16}
                data-cursor="EMAIL"
              >
                <Mail size={16} aria-hidden="true" />
                <span>{email}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </FluidAnchor>

              <FluidButton
                type="button"
                magnetic={0.1}
                className="contact-copy-btn"
                onClick={handleCopyEmail}
                data-cursor="COPY"
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copied ? "Copied to clipboard" : "Copy address"}</span>
              </FluidButton>
            </div>
          </div>

          <motion.form
            className="contact-form-panel"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Send a message to Sai Mohith Kappala"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={smoothSpring}
          >
            <div className="contact-form-head">
              <span>DIRECT MESSAGE</span>
              <span>RESPONSE VIA EMAIL</span>
            </div>

            {/* Honeypot spam guard */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
              />
            </div>

            <div className="contact-form-row">
              <div className={`contact-field ${focusedField === "name" ? "is-focused" : ""}`}>
                <label htmlFor="contact-name">Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-err" : undefined}
                  placeholder="Your name"
                />
                <AnimatePresence>
                  {errors.name && (
                    <motion.span
                      id="contact-name-err"
                      className="contact-error"
                      role="alert"
                      initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={snappySpring}
                    >
                      {errors.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              <div className={`contact-field ${focusedField === "email" ? "is-focused" : ""}`}>
                <label htmlFor="contact-email">Email *</label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  onChange={(e) => {
                    setForm((f) => ({ ...f, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-err" : undefined}
                  placeholder="you@domain.com"
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.span
                      id="contact-email-err"
                      className="contact-error"
                      role="alert"
                      initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={snappySpring}
                    >
                      {errors.email}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className={`contact-field ${focusedField === "subject" ? "is-focused" : ""}`}>
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onFocus={() => setFocusedField("subject")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                placeholder="Role opportunity, collaboration, or question"
              />
            </div>

            <div className={`contact-field ${focusedField === "message" ? "is-focused" : ""}`}>
              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => {
                  setForm((f) => ({ ...f, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-err" : undefined}
                placeholder="Tell me about what you’re building or hiring for..."
              />
              <AnimatePresence>
                {errors.message && (
                  <motion.span
                    id="contact-message-err"
                    className="contact-error"
                    role="alert"
                    initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={snappySpring}
                  >
                    {errors.message}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              type="submit"
              layout={!reduceMotion}
              className={`btn-primary contact-submit-btn is-${status}`}
              disabled={status === "sending"}
              whileHover={reduceMotion || status === "sending" ? undefined : { y: -1.5, scale: 1.015 }}
              whileTap={reduceMotion || status === "sending" ? undefined : { scale: 0.97 }}
              transition={status === "sent" ? bouncySpring : snappySpring}
              data-cursor="SEND"
            >
              <AnimatePresence mode="wait" initial={false}>
                {status === "sending" ? (
                  <motion.span
                    key="sending"
                    className="submit-morph-inner"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={snappySpring}
                  >
                    <Loader2 size={14} className="spin-glyph" aria-hidden="true" />
                    <span>Sending…</span>
                  </motion.span>
                ) : status === "sent" ? (
                  <motion.span
                    key="sent"
                    className="submit-morph-inner"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={bouncySpring}
                  >
                    <Check size={15} aria-hidden="true" />
                    <span>Message sent</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="idle"
                    className="submit-morph-inner"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={snappySpring}
                  >
                    <Send size={14} aria-hidden="true" />
                    <span>Send message</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <AnimatePresence>
              {feedback && (
                <motion.p
                  key={feedback}
                  className={`contact-status is-${status}`}
                  role="status"
                  aria-live="polite"
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={snappySpring}
                >
                  {status === "sent" ? (
                    <Check size={14} aria-hidden="true" />
                  ) : (
                    <AlertCircle size={14} aria-hidden="true" />
                  )}
                  <span>{feedback}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </div>

        <div className="contact-channels">
          {socialLinks.map((link, idx) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="channel-link"
              data-cursor="OPEN"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={reduceMotion ? undefined : { y: -1 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                ...smoothSpring,
                delay: reduceMotion ? 0 : idx * FLUID_STAGGER.fast,
              }}
            >
              <span className="channel-left">
                <span className="channel-icon" aria-hidden="true">
                  {link.icon}
                </span>
                <span>{link.label}</span>
              </span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </motion.a>
          ))}

          <motion.a
            href="/Sai_Mohith_Kappala_Resume.pdf"
            download
            className="channel-link"
            data-cursor="PDF"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={reduceMotion ? undefined : { y: -1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{
              ...smoothSpring,
              delay: reduceMotion ? 0 : 4 * FLUID_STAGGER.fast,
            }}
          >
            <span className="channel-left">
              <Download size={15} aria-hidden="true" />
              <span>Résumé (PDF)</span>
            </span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
