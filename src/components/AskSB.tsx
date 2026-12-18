"use client";

import { useEffect, useId, useRef, useState } from "react";
import { askSB, type AskAnswer, type AskChip } from "@/content/ask-sb";
import { TransitionLink } from "./Transition";

type Message = { from: "bot" | "me"; text: string; groups?: AskAnswer["groups"] };

const questions: AskAnswer[] = askSB.questions;

/** The Ask SB chat: a button at the bottom right that opens a panel of ready-made questions. */
export function AskSB() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [asked, setAsked] = useState<string[]>([]);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const scroller = useRef<HTMLDivElement>(null);
  const latestQuestion = useRef<HTMLDivElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Move focus into the panel when it opens, and back to the button when it closes.
  useEffect(() => {
    if (open) closeButton.current?.focus();
    else if (wasOpen.current) launcher.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const toggle = () => {
    if (!open && messages.length === 0) setMessages([{ from: "bot", text: askSB.greeting }]);
    setOpen(!open);
  };

  const ask = (q: AskAnswer) => {
    setMessages((m) => [...m, { from: "me", text: q.question }]);
    setAsked((a) => [...a, q.question]);
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: q.text, groups: q.groups }]);
    }, 900);
  };

  // A question that has been asked is never offered again.
  const choices = questions.filter((q) => !asked.includes(q.question));
  const started = asked.length > 0;

  // After each new message, bring the latest question to the top of the chat,
  // so its answer reads from the start instead of being pushed out of view.
  useEffect(() => {
    const log = scroller.current;
    const question = latestQuestion.current;
    if (!log) return;
    if (question) log.scrollTo({ top: question.offsetTop - 16, behavior: "smooth" });
    else log.scrollTop = 0;
  }, [messages, typing]);

  const lastQuestion = messages.map((m) => m.from).lastIndexOf("me");

  const questionButtons = choices.map((q) => (
    <button key={q.question} type="button" className="ask-question" disabled={typing} onClick={() => ask(q)}>
      {q.question}
    </button>
  ));

  return (
    <>
      {open && (
        <div className={`ask-wrap${started ? " ask-started" : ""}`}>
          {/* Once a question is asked, the rest move to this blurred rail beside the chat. */}
          {started && (
            <aside className="ask-rail" aria-label="More questions">
              <p className="label !text-[10.5px]">{askSB.nextLabel}</p>
              <div className="ask-rail-list">
                {questionButtons.length ? questionButtons : <p className="text-sm leading-relaxed text-mut">{askSB.allAsked}</p>}
              </div>
              {choices.length > 0 && <p className="ask-rail-footer label !text-[10px] !normal-case">{askSB.footer}</p>}
            </aside>
          )}
          <section className="ask-panel" aria-label="Chat with Ask SB">
            <div className="flex items-center gap-3 border-b border-line py-3.5 pr-4 pl-[18px]">
              <Emblem size={40} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-semibold">Ask SB</p>
                <p className="label flex items-center gap-1.5 !text-[10.5px]">
                  <span className="size-1.5 rounded-full bg-acc" />
                  {askSB.subtitle}
                </p>
              </div>
              <button
                ref={closeButton}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex size-11 items-center justify-center rounded-full border border-line bg-bg2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div ref={scroller} className="relative flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain p-4">
              <div className="flex flex-col gap-2.5" aria-live="polite">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    ref={i === lastQuestion ? latestQuestion : undefined}
                    className={`ask-msg ${m.from === "me" ? "ask-me" : "ask-bot"}`}
                  >
                    <p>{m.text}</p>
                    {m.groups?.map((g) => (
                      <div key={g.title} className="mt-2.5 flex flex-col gap-1.5 border-t border-line pt-2.5">
                        <p className="label !text-[10.5px] !text-acc">{g.title}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {g.items.map((item, j) => (
                            <Chip key={j} item={item} onNavigate={() => setOpen(false)} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              {typing && (
                <div className="ask-msg ask-bot flex gap-[5px] !py-[15px]" aria-label="Ask SB is typing">
                  <span className="ask-dot" />
                  <span className="ask-dot" />
                  <span className="ask-dot" />
                </div>
              )}
              {!started && (
                <div className="flex flex-col gap-2 pt-1">
                  <p className="label !text-[10.5px]">{askSB.firstLabel}</p>
                  {questionButtons}
                </div>
              )}
            </div>
            {!started && <p className="label px-3 pb-3 text-center !text-[10px] !normal-case">{askSB.footer}</p>}
          </section>
        </div>
      )}

      <div className="ask-launcher">
        {!open && <span className="ask-tip">{askSB.tip}</span>}
        <button
          ref={launcher}
          type="button"
          className="ask-button"
          onClick={toggle}
          aria-expanded={open}
          aria-label={open ? "Close chat" : "Open chat with Ask SB"}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 9l6 6 6-6" />
            </svg>
          ) : (
            <Emblem size={44} launcher />
          )}
        </button>
      </div>
    </>
  );
}

function Chip({ item, onNavigate }: { item: AskChip; onNavigate: () => void }) {
  if (typeof item === "string") return <span className="ask-chip">{item}</span>;
  if (item.href.startsWith("/"))
    return (
      <TransitionLink href={item.href} label={item.label} className="ask-chip ask-link" onClick={onNavigate}>
        {item.label}
      </TransitionLink>
    );
  return (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className="ask-chip ask-link">
      {item.label} ↗
    </a>
  );
}

/** The SB mark with a turning ring, as on the design. */
function Emblem({ size, launcher }: { size: number; launcher?: boolean }) {
  const gradient = `sb${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const fill = `url(#${gradient})`;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden>
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--s2)" />
          <stop offset="1" stopColor="var(--s1)" />
        </linearGradient>
      </defs>
      {launcher ? (
        <g className="spin">
          <circle cx="60" cy="60" r="52" fill="none" stroke="var(--mut)" strokeWidth="6" strokeDasharray="1 4.4" opacity=".7" />
          <circle cx="60" cy="8" r="5" fill="var(--acc)" />
        </g>
      ) : (
        <circle className="spin" cx="60" cy="60" r="54" fill="none" stroke="var(--acc)" strokeWidth="5" strokeDasharray="2 9" />
      )}
      <g fontFamily="var(--font-space-grotesk), sans-serif" fontWeight="700" fontSize={launcher ? 36 : 44} fill={fill} textAnchor="middle">
        <text x={launcher ? 44 : 42} y={launcher ? 73 : 76}>S</text>
        <text x={launcher ? 74 : 76} y={launcher ? 73 : 76}>B</text>
      </g>
    </svg>
  );
}
