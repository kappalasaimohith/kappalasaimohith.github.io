import { UbuntuWindow } from "./UbuntuWindow";
import { Send, AlertCircle, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { socials, personalInfo } from "../data/data";

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export const ContactSection = () => {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "mailto">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    if (!CONTACT_ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || "Visitor"}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`,
      );
      setStatus("mailto");
      setFeedback(
        "No backend form endpoint (VITE_CONTACT_ENDPOINT) is configured yet — opening your email client with this draft.",
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("sent");
      setFeedback("Message sent! I'll get back to you as soon as possible.");
      setName("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(`Could not send automatically. Please email me at ${personalInfo.email}.`);
    }
  };

  return (
    <UbuntuWindow title="Contact Me" windowId="contact" className="h-full">
      <div className="animate-fade-up md:flex md:gap-6 p-4 md:p-6 h-full">
        <div className="md:flex-1 space-y-4">
          {status === "sent" ? (
            <div className="text-center py-8 space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <p className="text-foreground font-semibold text-lg">Message sent!</p>
              <p className="text-sm text-muted-foreground">{feedback}</p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="text-xs text-primary hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 flex flex-col h-full">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="sr-only"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                />
                <input
                  type="email"
                  placeholder="Email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm"
                />
              </div>
              <textarea
                placeholder="Your message..."
                required
                minLength={10}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm resize-none flex-1 min-h-[120px]"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:brightness-110 transition-all flex items-center gap-2 text-sm shadow-lg w-fit disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
              </button>
              {feedback && (
                <p className="flex items-start gap-2 text-xs text-muted-foreground" role="status">
                  <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          )}
        </div>
        <div className="md:w-48 flex md:flex-col items-center justify-center gap-4 mt-6 md:mt-0">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="w-12 h-12 rounded-xl ubuntu-window-bg flex items-center justify-center hover:scale-110 hover:bg-primary/10 transition-all ubuntu-glow group"
              title={label}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
            >
              <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </UbuntuWindow>
  );
};
