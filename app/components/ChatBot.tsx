"use client";

import { useState, useRef, useEffect, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Message {
  role: "user" | "model";
  content: string;
  image?: string; // base64 PNG from CF Workers AI
}

// ─── Suggested starter questions ─────────────────────────────────────────────

const SUGGESTION_POOL = [
  "What services does Wayan offer?",
  "What automation workflows has he built?",
  "What AI tools does he work with?",
  "How does his meeting automation work?",
  "What is his experience with n8n?",
  "Is he available for freelance work?",
  "How can I hire Wayan?",
  "How does he work with clients?",
  "Can he work with US or UK teams?",
  "What is Lead-to-CRM Autopilot?",
  "Where can I see his public templates?",
  "What is not a fit for him?",
];

// ─── Detect image generation intent ──────────────────────────────────────────

const IMAGE_TRIGGERS = [
  /^\/image\b/i,
  /\bgenerate\s+(an?\s+)?(image|gambar|foto|picture|photo)\b/i,
  /\bcreate\s+(an?\s+)?(image|gambar|foto|picture|photo)\b/i,
  /\bdraw\s+(an?\s+)?/i,
  /\bmake\s+(an?\s+)?(image|gambar|foto|picture|photo)\b/i,
  /\bbuatkan\s+(gambar|foto|image)?\s*/i,
  /^gambar\s+/i,
  /\bgenerate\s+gambar\b/i,
  /\bbikin\s+(gambar|foto|image)\b/i,
];

function detectImageIntent(text: string): string | null {
  const t = text.trim();
  for (const re of IMAGE_TRIGGERS) {
    if (re.test(t)) {
      // Strip the trigger prefix to get the actual prompt
      const prompt = t.replace(re, "").trim();
      // Return the full original text as prompt if stripping leaves nothing
      return prompt || t;
    }
  }
  return null;
}



// Matches: mailto:..., https://..., http://...
const URL_REGEX = /(mailto:[^\s,)]+|https?:\/\/[^\s,)"]+)/g;

type ChatCta = {
  href: string;
  label: string;
  kind: "primary" | "secondary";
};

function classifyCta(url: string): ChatCta | null {
  const href = url.trim().replace(/[.,;:!?)\]}]+$/, "");
  const lower = href.toLowerCase();
  if (lower.includes("calendly.com")) {
    return { href, label: "Book a call", kind: "primary" };
  }
  if (lower.includes("wa.me") || lower.includes("whatsapp.com")) {
    return { href, label: "WhatsApp", kind: "secondary" };
  }
  if (lower.startsWith("mailto:")) {
    return { href, label: "Email Wayan", kind: "secondary" };
  }
  if (lower.includes("upwork.com")) {
    return { href, label: "Upwork", kind: "secondary" };
  }
  if (lower.includes("linkedin.com")) {
    return { href, label: "LinkedIn", kind: "secondary" };
  }
  if (lower.includes("n8n.io/creators")) {
    return { href, label: "n8n templates", kind: "secondary" };
  }
  return null;
}

function extractCtas(text: string): { clean: string; ctas: ChatCta[] } {
  const found: ChatCta[] = [];
  const seen = new Set<string>();

  const clean = text
    .replace(URL_REGEX, (raw) => {
      const cta = classifyCta(raw);
      if (cta && !seen.has(cta.href)) {
        seen.add(cta.href);
        found.push(cta);
        return "";
      }
      return raw;
    })
    // tidy leftover CTA filler lines
    .replace(/[ \t]+/g, " ")
    .replace(/[ \t]*\n[ \t]*/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+([.,!?])/g, "$1")
    .replace(/\(\s*\)/g, "")
    .replace(/\bat\s*\./gi, ".")
    .replace(/\s{2,}/g, " ")
    .trim();

  // Prefer calendly first, then keep max 3
  found.sort((a, b) => Number(b.kind === "primary") - Number(a.kind === "primary"));
  return { clean, ctas: found.slice(0, 3) };
}

function linkifySegment(text: string, keyPrefix: string) {
  const segments = text.split(URL_REGEX);
  return segments.map((seg, i) => {
    if (URL_REGEX.test(seg)) {
      URL_REGEX.lastIndex = 0;
      const href = seg.replace(/[.,;:!?)\]}]+$/, "");
      const isMail = href.startsWith("mailto:");
      const label = isMail
        ? href.replace("mailto:", "")
        : href.replace(/^https?:\/\//, "").replace(/\/$/, "");
      return (
        <a
          key={`${keyPrefix}-${i}`}
          href={href}
          target={isMail ? undefined : "_blank"}
          rel="noopener noreferrer"
          className="chatbot-link"
        >
          {label}
        </a>
      );
    }
    URL_REGEX.lastIndex = 0;
    return <span key={`${keyPrefix}-${i}`}>{seg}</span>;
  });
}

function renderText(text: string) {
  return text.split("\n").map((line, i) => {
    if (line.trim() === "") return <br key={i} />;
    return (
      <p key={i} className="chatbot-msg-line">
        {linkifySegment(line, `l${i}`)}
      </p>
    );
  });
}

function CtaButtons({ ctas }: { ctas: ChatCta[] }) {
  if (!ctas.length) return null;
  const stacked = ctas.length === 1;
  return (
    <div className={`chatbot-ctas ${stacked ? "chatbot-ctas-stack" : "chatbot-ctas-row"}`}>
      {ctas.map((cta) => (
        <a
          key={cta.href}
          href={cta.href}
          target={cta.href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          className={`chatbot-cta-btn ${
            cta.kind === "primary" ? "chatbot-cta-primary" : "chatbot-cta-secondary"
          }`}
        >
          {cta.label}
        </a>
      ))}
    </div>
  );
}

// ─── Grok-style mark: black orb + white pill eyes ────────────────────────────

function EyesAvatar({
  size = "sm",
  motion = "idle",
}: {
  size?: "sm" | "md" | "lg" | "fab";
  /** idle = static · blink = soft blink only · live = FAB look + blink */
  motion?: "idle" | "blink" | "live";
}) {
  const dim = size === "fab" ? 40 : size === "lg" ? 40 : size === "md" ? 30 : 22;

  return (
    <span className={`chatbot-bot chatbot-bot-${motion}`} aria-hidden="true">
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="chatbot-bot-svg"
      >
        <circle cx="20" cy="20" r="18" fill="#111111" />
        {/* Eyes sit upper-right, tilted like Grok */}
        <g className="chatbot-eyes" transform="rotate(18 22.5 15.5)">
          <rect
            className="chatbot-eye"
            x="17.4"
            y="10.2"
            width="3.4"
            height="8.2"
            rx="1.7"
            fill="#FAFAFA"
          />
          <rect
            className="chatbot-eye-lid chatbot-eye-lid-left"
            x="17.4"
            y="10.2"
            width="3.4"
            height="8.2"
            rx="1.7"
            fill="#111111"
          />
          <rect
            className="chatbot-eye"
            x="23.2"
            y="11"
            width="3"
            height="7.2"
            rx="1.5"
            fill="#FAFAFA"
          />
          <rect
            className="chatbot-eye-lid chatbot-eye-lid-right"
            x="23.2"
            y="11"
            width="3"
            height="7.2"
            rx="1.5"
            fill="#111111"
          />
        </g>
      </svg>
    </span>
  );
}

function TypingDots() {
  return (
    <div className="chatbot-typing">
      <span />
      <span />
      <span />
    </div>
  );
}

// ─── Single message bubble ────────────────────────────────────────────────────

function Bubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  const parsed =
    !isUser && !msg.image ? extractCtas(msg.content) : { clean: msg.content, ctas: [] as ChatCta[] };

  return (
    <div className={`chatbot-bubble-row ${isUser ? "chatbot-bubble-row-user" : "chatbot-bubble-row-bot"}`}>
      {!isUser && <EyesAvatar size="sm" motion="idle" />}
      <div className="chatbot-bubble-col">
        <div className={`chatbot-bubble ${isUser ? "chatbot-bubble-user" : "chatbot-bubble-bot"}`}>
          {msg.image ? (
            // Base64 from Workers AI — next/image does not help here
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`data:image/jpeg;base64,${msg.image}`}
              alt={msg.content || "Generated image"}
              className="chatbot-generated-img"
            />
          ) : (
            renderText(parsed.clean)
          )}
        </div>
        {!isUser ? <CtaButtons ctas={parsed.ctas} /> : null}
      </div>
    </div>
  );
}

// ─── Main ChatBot component ───────────────────────────────────────────────────

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usedModel, setUsedModel] = useState<string | null>(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipDismissed, setTooltipDismissed] = useState(false);
  const [suggestions] = useState<string[]>(() => {
    const pool = [...SUGGESTION_POOL];
    const picked: string[] = [];
    while (picked.length < 4 && pool.length > 0) {
      const idx = Math.floor(Math.random() * pool.length);
      picked.push(pool.splice(idx, 1)[0]);
    }
    return picked;
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  // Show tooltip after 2s, hide after 5s — only once
  useEffect(() => {
    if (tooltipDismissed || open) return;
    const showTimer = setTimeout(() => setShowTooltip(true), 2000);
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
      setTooltipDismissed(true);
    }, 7000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [tooltipDismissed, open]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      const userMsg: Message = { role: "user", content: trimmed };
      const next = [...messages, userMsg];
      setMessages(next);
      setInput("");
      setLoading(true);
      setError(null);

      // ── Image generation branch ──────────────────────────────────────────
      const imagePrompt = detectImageIntent(trimmed);
      if (imagePrompt) {
        try {
          const res = await fetch("/api/image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: imagePrompt }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error ?? "Image generation failed");
          setUsedModel(data.model ?? "flux-1-schnell");
          setMessages((prev) => [
            ...prev,
            { role: "model", content: imagePrompt, image: data.image },
          ]);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Image generation failed");
        } finally {
          setLoading(false);
        }
        return;
      }

      // ── Text chat branch (Gemini streaming) ─────────────────────────────
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error ?? "Something went wrong");
        }

        const data = (await res.json()) as { text?: string; model?: string };
        if (data.model) setUsedModel(data.model);
        setMessages((prev) => [
          ...prev,
          { role: "model", content: data.text ?? "No response." },
        ]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to get response");
      } finally {
        setLoading(false);
      }
    },
    [messages, loading]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const showSuggestions = messages.length === 0 && !loading;

  return (
    <>
      {/* ── Chat window ──────────────────────────────────────────────────── */}
      <div
        className={`chatbot-window ${open ? "chatbot-window-open" : "chatbot-window-closed"}`}
        role="dialog"
        aria-label="Wayan Phantom AI Chat"
        aria-modal="true"
      >
        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <EyesAvatar size="md" motion="idle" />
            <div>
              <p className="chatbot-header-name">Wayan Phantom Bot</p>
              <p className="chatbot-header-sub">Ask me anything about Wayan</p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="chatbot-close-btn"
            aria-label="Close chat"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages area */}
        <div className="chatbot-messages" role="log" aria-live="polite">
          {/* Welcome */}
          {messages.length === 0 && (
            <div className="chatbot-welcome">
              <EyesAvatar size="lg" motion="blink" />
              <p className="chatbot-welcome-title">Hi! I&apos;m Wayan Phantom Bot</p>
              <p className="chatbot-welcome-sub">
                Ask me anything about Wayan&apos;s skills, experience, projects, or availability.
              </p>
            </div>
          )}

          {/* Suggestion chips */}
          {showSuggestions && (
            <div className="chatbot-suggestions" role="list">
              {suggestions.map((s) => (
                <button
                  key={s}
                  role="listitem"
                  className="chatbot-suggestion-chip"
                  onClick={() => sendMessage(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Message bubbles */}
          {messages.map((msg, i) => (
            <Bubble key={i} msg={msg} />
          ))}

          {/* Typing indicator */}
          {loading && (
            <div className="chatbot-bubble-row chatbot-bubble-row-bot">
              <EyesAvatar size="sm" motion="idle" />
              <div className="chatbot-bubble chatbot-bubble-bot">
                <TypingDots />
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="chatbot-error" role="alert">
              ⚠️ {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Model badge */}
        {usedModel && (
          <div className="chatbot-model-badge" aria-label={`Powered by ${usedModel}`}>
            ✦ {usedModel}
          </div>
        )}

        {/* Input area */}
        <div className="chatbot-input-area">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Wayan…"
            className="chatbot-input"
            rows={1}
            disabled={loading}
            aria-label="Chat message"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="chatbot-send-btn"
            aria-label="Send message"
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Floating trigger button + animations ─────────────────────────── */}
      <div className="chatbot-fab-wrap">
        {/* Tooltip bubble */}
        {!open && showTooltip && (
          <div className="chatbot-tooltip" role="status">
            <span>Ask me anything 👋</span>
            <button
              className="chatbot-tooltip-close"
              aria-label="Dismiss"
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
                setTooltipDismissed(true);
              }}
            >
              ×
            </button>
          </div>
        )}

        {/* Pulse rings — only when closed */}
        {!open && (
          <>
            <span className="chatbot-pulse chatbot-pulse-1" aria-hidden="true" />
            <span className="chatbot-pulse chatbot-pulse-2" aria-hidden="true" />
          </>
        )}

        <button
          onClick={() => {
            setOpen((v) => !v);
            setShowTooltip(false);
            setTooltipDismissed(true);
          }}
          className={`chatbot-fab ${open ? "chatbot-fab-active" : ""}`}
          aria-label={open ? "Close chat" : "Open Wayan Phantom Bot"}
          aria-expanded={open}
        >
          {open ? (
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <EyesAvatar size="fab" motion="live" />
          )}
        </button>
      </div>
    </>
  );
}
