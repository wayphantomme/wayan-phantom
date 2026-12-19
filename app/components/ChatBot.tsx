"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface Message {
  role: "user" | "model";
  content: string;
}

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

function isHiddenContact(url: string) {
  try {
    const host = new URL(url.trim()).hostname.replace(/\.$/, "").toLowerCase();
    return host === ["wa", "me"].join(".") || host === "whatsapp.com" || host.endsWith(".whatsapp.com");
  } catch {
    return false;
  }
}

function extractCtas(text: string): { clean: string; ctas: ChatCta[] } {
  const found: ChatCta[] = [];
  const seen = new Set<string>();

  const clean = text
    .replace(URL_REGEX, (raw) => {
      if (isHiddenContact(raw)) return "";
      const cta = classifyCta(raw);
      if (cta && !seen.has(cta.href)) {
        seen.add(cta.href);
        found.push(cta);
        return "";
      }
      return raw;
    })
    .replace(/[ \t]+/g, " ")
    .replace(/[ \t]*\n[ \t]*/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+([.,!?])/g, "$1")
    .replace(/\(\s*\)/g, "")
    .replace(/\bat\s*\./gi, ".")
    .replace(/\s{2,}/g, " ")
    .trim();

  found.sort((a, b) => Number(b.kind === "primary") - Number(a.kind === "primary"));
  return { clean, ctas: found.slice(0, 3) };
}

function linkifySegment(text: string, keyPrefix: string) {
  const segments = text.split(URL_REGEX);
  return segments.map((seg, i) => {
    if (URL_REGEX.test(seg)) {
      URL_REGEX.lastIndex = 0;
      const href = seg.replace(/[.,;:!?)\]}]+$/, "");
      if (isHiddenContact(href)) return <span key={`${keyPrefix}-${i}`} />;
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

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6.75A2.25 2.25 0 0 1 8.25 4.5h7.5A2.25 2.25 0 0 1 18 6.75v6.5A2.25 2.25 0 0 1 15.75 15.5H9.2L5 18.4V6.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TypingDots() {
  return (
    <div className="chatbot-typing" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

function Bubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  const parsed = !isUser ? extractCtas(msg.content) : { clean: msg.content, ctas: [] as ChatCta[] };

  return (
    <div className={`chatbot-bubble-row ${isUser ? "chatbot-bubble-row-user" : "chatbot-bubble-row-bot"}`}>
      <div className="chatbot-bubble-col">
        <div className={`chatbot-bubble ${isUser ? "chatbot-bubble-user" : "chatbot-bubble-bot"}`}>
          {renderText(parsed.clean)}
        </div>
        {!isUser ? <CtaButtons ctas={parsed.ctas} /> : null}
      </div>
    </div>
  );
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [usedModel, setUsedModel] = useState<string | null>(null);
  const [suggestions] = useState<string[]>(() => SUGGESTION_POOL.slice(0, 4));

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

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

  useEffect(() => {
    document.body.classList.toggle("chat-open", open);
    return () => document.body.classList.remove("chat-open");
  }, [open]);

  return (
    <>
      <div
        className={`chatbot-window ${open ? "chatbot-window-open" : "chatbot-window-closed"}`}
        role="dialog"
        aria-label="Wayan Phantom assistant"
        aria-modal="true"
      >
        <div className="chatbot-header">
          <div className="chatbot-header-info">
            <div>
              <p className="chatbot-header-name">Wayan Phantom</p>
              <p className="chatbot-header-sub">AI Automation Specialist</p>
            </div>
          </div>
          <button
            ref={closeRef}
            onClick={() => setOpen(false)}
            className="chatbot-close-btn"
            aria-label="Close chat"
            type="button"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="chatbot-messages" role="log" aria-live="polite">
          {messages.length === 0 && (
            <div className="chatbot-welcome">
              <p className="chatbot-welcome-title">Ask about the work</p>
              <p className="chatbot-welcome-sub">
                Services, templates, tools, or how a project starts.
              </p>
            </div>
          )}

          {showSuggestions && (
            <div className="chatbot-suggestions" role="list">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  role="listitem"
                  className="chatbot-suggestion-chip"
                  onClick={() => sendMessage(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {messages.map((msg, i) => (
            <Bubble key={i} msg={msg} />
          ))}

          {loading && (
            <div className="chatbot-bubble-row chatbot-bubble-row-bot">
              <div className="chatbot-bubble chatbot-bubble-bot">
                <TypingDots />
                <span className="sr-only">Writing a reply</span>
              </div>
            </div>
          )}

          {error && (
            <div className="chatbot-error" role="alert">
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {usedModel && (
          <div className="chatbot-model-badge">{usedModel}</div>
        )}

        <div className="chatbot-input-area">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about the work"
            className="chatbot-input"
            rows={1}
            disabled={loading}
            aria-label="Chat message"
          />
          <button
            type="button"
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="chatbot-send-btn"
            aria-label="Send message"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="chatbot-fab-wrap">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={`chatbot-fab ${open ? "chatbot-fab-active" : ""}`}
          aria-label={open ? "Close chat" : "Open chat"}
          aria-expanded={open}
        >
          {open ? (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <ChatIcon />
          )}
        </button>
      </div>
    </>
  );
}
