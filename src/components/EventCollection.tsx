import type { SocietyEvent } from "../data/types";
import { eventDateLabel } from "../data/events";
import { ScrollStack, ScrollStackItem } from "./ScrollStack";
import { Reveal } from "./Reveal";

export function EventWhen({ event }: { event: SocietyEvent }) {
  const label = eventDateLabel(event);
  if (!label) return null;
  return event.date ? (
    <time dateTime={event.date}>{label}</time>
  ) : (
    <span>{label}</span>
  );
}
export function EventCollection({
  entries,
  onSelect,
}: {
  entries: SocietyEvent[];
  onSelect: (event: SocietyEvent) => void;
}) {
  return (
    <ScrollStack className="arena-stack" itemDistance={70}>
      {Array.from({ length: Math.ceil(entries.length / 2) }, (_, group) => {
        const pair = entries.slice(group * 2, group * 2 + 2);
        return (
          <ScrollStackItem key={pair.map((event) => event.id).join("-")}>
            <div className="event-grid">
              {pair.map((event) => (
                <Reveal key={event.id}>
                  <button
                    className="event-card"
                    aria-haspopup="dialog"
                    onClick={() => onSelect(event)}
                  >
                    <div className="event-card-image">
                      {event.coverImage && (
                        <img src={event.coverImage} alt="" loading="lazy" />
                      )}
                      <h3>
                        {event.shortName ?? event.name}
                        <span className="blue" aria-hidden="true">
                          ↗
                        </span>
                      </h3>
                    </div>
                    <div className="event-meta mono">
                      <span>{event.category ?? "Event"}</span>
                      <EventWhen event={event} />
                    </div>
                    <p>{event.shortDescription}</p>
                  </button>
                </Reveal>
              ))}
            </div>
          </ScrollStackItem>
        );
      })}
    </ScrollStack>
  );
}
