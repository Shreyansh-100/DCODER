import { useState } from "react";
import { events } from "../data/events";
import type { SocietyEvent } from "../data/types";
import { EventRecord } from "../components/EventRecord";
import { EventCollection } from "../components/EventCollection";
import "./Arena.css";
import { Empty } from "../components/Reveal";
import { DecryptedText } from "../components/DecryptedText";
export default function Arena() {
  const [selected, setSelected] = useState<SocietyEvent | null>(null);
  const [filter, setFilter] = useState("All events");
  const categories = [
    "All events",
    ...new Set(events.map((e) => e.category).filter((c): c is string => !!c)),
  ];
  const entries = events.filter(
    (event) => filter === "All events" || event.category === filter,
  );
  const upcoming = entries.filter((event) => event.status === "upcoming");
  const past = entries
    .filter((event) => event.status !== "upcoming")
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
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
            Events &amp; initiatives<span className="blue">.</span>
          </h2>
          <label className="arena-filter">
            <span className="mono">Category</span>
            <select
              aria-label="Filter events by category"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
        {upcoming.length > 0 && (
          <section className="event-collection" data-event-state="upcoming">
            <div className="event-collection-heading">
              <h3>
                Upcoming events<span className="blue">↗</span>
              </h3>
              <p>Programme titles are provisional. Dates will be announced.</p>
            </div>
            <EventCollection entries={upcoming} onSelect={setSelected} />
          </section>
        )}
        {past.length > 0 && (
          <section className="event-collection" data-event-state="past">
            <div className="event-collection-heading">
              <h3>Past events &amp; initiatives</h3>
            </div>
            <EventCollection entries={past} onSelect={setSelected} />
          </section>
        )}
        {!entries.length && (
          <Empty label="EVENTS" title="No events in this category.">
            Choose another category to explore our events and initiatives.
          </Empty>
        )}
      </section>
      {selected && (
        <EventRecord event={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
