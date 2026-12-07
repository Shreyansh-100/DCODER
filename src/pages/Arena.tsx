import { useState } from "react";
import { events } from "../data/events";
import { safeLink, type SocietyEvent } from "../data/types";
import { Dialog } from "../components/Dialog";
import { ScrollStack, ScrollStackItem } from "../components/ScrollStack";
import { Empty, Reveal } from "../components/Reveal";
import { DecryptedText } from "../components/DecryptedText";
const date = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
export default function Arena() {
  const [selected, setSelected] = useState<SocietyEvent | null>(null);
  const [filter, setFilter] = useState("All events");
  const categories = [
    "All events",
    ...new Set(events.map((e) => e.category).filter((c): c is string => !!c)),
  ];
  const entries = [...events]
    .filter((e) => filter === "All events" || e.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <section className="page-hero arena-hero">
        <div className="section-label mono">
          <span className="blue">THE ARENA</span>
        </div>
        <h1 aria-label="Step into the arena.">
          <DecryptedText text="Step into" />
          <br />
          <DecryptedText text="the" />{" "}
          <span className="hero-emphasis">
            <DecryptedText text="arena." />
          </span>
          <span className="hero-arrow" aria-hidden="true">
            ↗
          </span>
        </h1>
        <div className="page-intro">
          <p>
            <DecryptedText
              text="Bring a question. Find your team. Build something you haven’t tried before."
              multiline
            />
          </p>
          <p>
            <DecryptedText
              text="From hands-on workshops to build nights and technical challenges, The Arena is where ideas meet a deadline. Explore the events, revisit what happened, and find a starting point for your next challenge."
              multiline
            />
          </p>
        </div>
      </section>
      <section className="section event-section">
        <div className="archive-toolbar">
          <h2>
            Event archive<span className="blue">.</span>
          </h2>
          <div role="group" aria-label="Filter events">
            {categories.map((category) => (
              <button
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        {entries.length ? (
          <ScrollStack className="arena-stack" itemDistance={70}>
            {Array.from(
              { length: Math.ceil(entries.length / 2) },
              (_, group) => (
                <ScrollStackItem key={group}>
                  <div className="event-grid">
                    {entries.slice(group * 2, group * 2 + 2).map((event, i) => (
                      <Reveal
                        key={event.id}
                        className={i % 3 === 0 ? "event-wide" : ""}
                      >
                        <button
                          className="event-card"
                          onClick={() => setSelected(event)}
                        >
                          <div className="event-card-image">
                            {event.coverImage && (
                              <img
                                src={event.coverImage}
                                alt=""
                                loading="lazy"
                              />
                            )}
                            <h3>
                              {event.name}
                              <span className="blue" aria-hidden="true">
                                ↗
                              </span>
                            </h3>
                          </div>
                          <div className="event-meta mono">
                            <span>{event.category ?? "EVENT"}</span>
                            <time dateTime={event.date}>
                              {date(event.date)}
                            </time>
                          </div>
                          <p>{event.shortDescription}</p>
                        </button>
                      </Reveal>
                    ))}
                  </div>
                </ScrollStackItem>
              ),
            )}
          </ScrollStack>
        ) : (
          <Empty
            label="EVENT ARCHIVE / NO VERIFIED ENTRIES YET"
            title="The next event belongs here."
          >
            Event names, dates, photos and details are awaiting official
            records. Once supplied, they will be published here.
          </Empty>
        )}
      </section>
      {selected && (
        <Dialog
          title="THE ARENA / EVENT RECORD"
          onClose={() => setSelected(null)}
        >
          <article className="event-detail">
            {selected.coverImage && (
              <img src={selected.coverImage} alt={selected.name} />
            )}
            <time className="mono blue" dateTime={selected.date}>
              {date(selected.date)}
            </time>
            <h2>{selected.name}</h2>
            <p>{selected.fullDescription}</p>
            {selected.highlights && (
              <ul>
                {selected.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            {selected.gallery?.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${selected.name} gallery photo ${i + 1}`}
                loading="lazy"
              />
            ))}
            {safeLink(selected.websiteUrl) && (
              <a
                className="button"
                href={safeLink(selected.websiteUrl)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit event website ↗
              </a>
            )}
          </article>
        </Dialog>
      )}
    </>
  );
}
