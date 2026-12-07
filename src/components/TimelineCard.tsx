// From Uiverse.io by ilkhoeri - https://uiverse.io/ilkhoeri/smooth-quail-87
// MIT License, Copyright (c) ilkhoeri (ilkhoeri)
import { useEffect, useRef, useState } from "react";
import type { Milestone } from "../data/types";
import "./TimelineCard.css";

export function TimelineCard({ milestone }: { milestone: Milestone }) {
  const emphasis =
    milestone.titleEmphasis ?? milestone.title.split(" ").at(-1)!;
  const emphasisAt = milestone.title.indexOf(emphasis);
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    const node = ref.current!;
    let visible = false;
    const update = () => {
      node.dataset.active = String(visible && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(
        `${milestone.dateLabel} — ${milestone.title}\n\n${milestone.description}`,
      );
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("error");
    }
  };

  return (
    <article className="journey-card" ref={ref}>
      <div className="journey-card__wrap">
        <div className="journey-card__terminal">
          <div className="journey-card__head">
            <p className="journey-card__title">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
                aria-hidden="true"
              >
                <path d="M7 15L10 12L7 9M13 15H17M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21Z" />
              </svg>
              {milestone.dateLabel}
            </p>
            <button
              className="journey-card__copy"
              type="button"
              onClick={copy}
              aria-label={`Copy ${milestone.dateLabel} milestone`}
              title={status === "copied" ? "Copied" : "Copy milestone"}
              data-copied={status === "copied" || undefined}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
                aria-hidden="true"
              >
                <path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" />
                <path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z" />
              </svg>
            </button>
          </div>
          <div className="journey-card__body">
            <pre className="journey-card__pre" aria-hidden="true">
              <code>-&nbsp;</code>
              <code>cat&nbsp;</code>
              <code
                className="journey-card__cmd"
                data-cmd={`./${milestone.dateLabel.toLowerCase()}`}
              />
            </pre>
            <h3 className="journey-card__heading">
              {emphasisAt < 0 ? (
                milestone.title
              ) : (
                <>
                  {milestone.title.slice(0, emphasisAt)}
                  <span className="journey-card__emphasis">{emphasis}</span>
                  {milestone.title.slice(emphasisAt + emphasis.length)}
                </>
              )}
            </h3>
            <p className="journey-card__description">{milestone.description}</p>
            {milestone.image && (
              <img src={milestone.image} alt={milestone.title} loading="lazy" />
            )}
            <span className="sr-only" role="status">
              {status === "copied" ? "Milestone copied." : ""}
            </span>
            {status === "error" && (
              <p className="journey-card__feedback" role="status">
                Couldn’t copy. Select the text to copy it manually.
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
