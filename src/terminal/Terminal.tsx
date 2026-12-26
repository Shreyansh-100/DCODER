import { useEffect, useRef, useState, type FormEvent } from "react";
import { Dialog } from "../components/Dialog";
import { CloudEngine, cannedReply, type Message } from "./engines";
import { council } from "../data/council";
import { events, eventDateLabel } from "../data/events";
import { projects } from "../data/projects";

const localReplies = new Map<string, string>([
  [
    "help",
    "Commands: help, about, team, events, projects, clear. Enter sends. Stop cancels. Escape closes. Messages go to our chat service. This page keeps history only while the terminal is open. No shell commands are executed.",
  ],
  [
    "about",
    "D_CODER is a student technical society at Delhi Technological University. Try team, events or projects. Surviving my personality is your first technical challenge.",
  ],
  [
    "team",
    council.length
      ? `Council:\n${council.map((m) => `${m.name} — ${m.position}`).join("\n")}`
      : "Official council records are still pending.",
  ],
  [
    "events",
    events.length
      ? `Events:\n${events
          .map((e) => {
            const date = eventDateLabel(e);
            const timing = [e.status === "upcoming" ? "Upcoming" : null, date]
              .filter(Boolean)
              .join(" · ");
            return [
              timing,
              `${e.name}${e.provisionalTitle ? " (provisional)" : ""}`,
              e.category ?? "Event",
            ]
              .filter(Boolean)
              .join(" / ");
          })
          .join("\n")}`
      : "Official event records are still pending.",
  ],
  [
    "projects",
    projects.length
      ? `Projects:\n${projects.map((p) => `${p.title} — ${p.status}`).join("\n")}`
      : "Official project records are still pending.",
  ],
]);
export default function Terminal({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Message[]>([]);
  const [generating, setGenerating] = useState(false);
  const [notice, setNotice] = useState("");
  const [cursor, setCursor] = useState({
    index: 0,
    scroll: 0,
    selected: false,
  });
  const engine = useRef(new CloudEngine());
  const mounted = useRef(true);
  const busy = useRef(false);
  const generation = useRef(0);
  const transcript = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const stopButton = useRef<HTMLButtonElement>(null);
  const tokenFrame = useRef(0);
  const pending = useRef("");
  const syncCursor = () => {
    const el = field.current;
    if (!el) return;
    setCursor({
      index: el.selectionStart ?? 0,
      scroll: el.scrollLeft,
      selected: el.selectionStart !== el.selectionEnd,
    });
  };
  useEffect(() => {
    mounted.current = true;
    field.current?.focus();
    return () => {
      mounted.current = false;
      generation.current++;
      cancelAnimationFrame(tokenFrame.current);
      engine.current.dispose();
    };
  }, []);
  useEffect(() => {
    transcript.current?.scrollTo({ top: transcript.current.scrollHeight });
  }, [history, generating]);
  useEffect(syncCursor, [input, generating]);
  useEffect(() => {
    if (generating) stopButton.current?.focus({ preventScroll: true });
    else field.current?.focus({ preventScroll: true });
  }, [generating]);
  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || busy.current) return;
    const text = input.trim().slice(0, 1200);
    setInput("");
    setNotice("");
    if (text.toLowerCase() === "clear") {
      setHistory([]);
      return;
    }
    const next = [...history, { role: "user" as const, content: text }].slice(
      -19,
    );
    const localReply = localReplies.get(text.toLowerCase());
    if (localReply) {
      setHistory([
        ...next,
        {
          role: "assistant",
          content: localReply,
        },
      ]);
      return;
    }
    busy.current = true;
    setGenerating(true);
    const id = ++generation.current;
    setHistory([...next, { role: "assistant", content: "" }]);
    pending.current = "";
    let received = false;
    const flush = () => {
      tokenFrame.current = 0;
      if (!mounted.current || id !== generation.current) return;
      const text = pending.current;
      pending.current = "";
      if (text)
        setHistory((h) => {
          const copy = [...h];
          copy[copy.length - 1] = {
            role: "assistant",
            content: copy.at(-1)!.content + text,
          };
          return copy;
        });
    };
    try {
      await engine.current.generate(next, (token) => {
        if (!mounted.current || id !== generation.current) return;
        received = true;
        pending.current += token;
        if (!tokenFrame.current)
          tokenFrame.current = requestAnimationFrame(flush);
      });
    } catch (error) {
      if (mounted.current && id === generation.current) {
        if (error instanceof DOMException && error.name === "AbortError") {
          if (!received)
            setHistory((h) => [
              ...h.slice(0, -1),
              {
                role: "assistant",
                content: "Stopped. Even I need a moment sometimes.",
              },
            ]);
        } else {
          setNotice(
            error instanceof Error
              ? error.message
              : "Connection unavailable. A little canned wit will have to do.",
          );
          if (!received)
            setHistory((h) => [
              ...h.slice(0, -1),
              { role: "assistant", content: cannedReply(text) },
            ]);
        }
      }
    } finally {
      cancelAnimationFrame(tokenFrame.current);
      flush();
      if (mounted.current && id === generation.current) {
        busy.current = false;
        setGenerating(false);
      }
    }
  };
  return (
    <Dialog title="D_CODER OS" onClose={onClose} className="terminal">
      <div className="terminal-body" ref={transcript}>
        <p className="terminal-greeting">
          D_CODER OS [Version 1.0]
          <br />
          (c) D_CODER. All bugs reserved.
        </p>
        {notice && (
          <p role="status" className="terminal-notice">
            {notice}
          </p>
        )}
        <div
          className="transcript"
          role="log"
          aria-label="Terminal transcript"
          aria-live={generating ? "off" : "polite"}
        >
          {history.map((m, i) => (
            <div key={i} className={m.role}>
              {m.role === "user" && <span>{"C:\\Users\\visitor>"}</span>}
              {m.content ||
                (generating ? (
                  <span className="terminal-caret" aria-label="Thinking">
                    ▊
                  </span>
                ) : (
                  ""
                ))}
            </div>
          ))}
        </div>
        {!generating && (
          <form onSubmit={send}>
            <label className="sr-only" htmlFor="terminal-input">
              Terminal message
            </label>
            <span aria-hidden="true" className="terminal-prompt">
              {"C:\\Users\\visitor>"}
            </span>
            <div className="terminal-entry">
              <input
                ref={field}
                id="terminal-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onSelect={syncCursor}
                onScroll={syncCursor}
                onKeyUp={syncCursor}
                onPointerUp={syncCursor}
                onFocus={syncCursor}
                maxLength={1200}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
              />
              {!cursor.selected && (
                <span
                  className="terminal-input-cursor"
                  aria-hidden="true"
                  style={{
                    left: `clamp(0px, calc(${cursor.index}ch - ${cursor.scroll}px), calc(100% - 1ch))`,
                  }}
                />
              )}
            </div>
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              ↵
            </button>
          </form>
        )}
        <div className="terminal-controls mono">
          {generating ? (
            <button ref={stopButton} onClick={() => engine.current.cancel()}>
              Stop generation ■
            </button>
          ) : (
            <span />
          )}
          <button
            disabled={generating}
            onClick={() => {
              setHistory([]);
              setNotice("");
            }}
          >
            Clear
          </button>
        </div>
      </div>
    </Dialog>
  );
}
