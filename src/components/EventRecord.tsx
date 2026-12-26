import { useId } from "react";
import { safeLink, type SocietyEvent } from "../data/types";
import { Dialog } from "./Dialog";
import { EventWhen } from "./EventCollection";

export function EventRecord({
  event,
  onClose,
}: {
  event: SocietyEvent;
  onClose: () => void;
}) {
  const titleId = useId();
  return (
    <Dialog
      title="THE ARENA / EVENT RECORD"
      labelledBy={titleId}
      onClose={onClose}
      className="arena-record-dialog"
    >
      <article className="event-detail">
        {event.coverImage && (
          <img
            src={event.coverImage}
            alt={event.coverImageAlt ?? `Abstract illustration for ${event.shortName ?? event.name}`}
          />
        )}
        {!event.hideDate && (
          <div className="event-record-date mono blue">
            <EventWhen event={event} />
          </div>
        )}
        <h2 id={titleId}>{event.name}</h2>
        <p className="event-record-category mono">{event.category}</p>
        {event.provisionalTitle && (
          <p className="event-record-note">
            Programme title is provisional. Dates will be announced.
          </p>
        )}
        <p>{event.fullDescription}</p>
        {event.collaborators?.length || event.reach ? (
          <dl className="event-record-facts">
            {event.collaborators?.length ? (
              <div>
                <dt>Collaboration</dt>
                <dd>{event.collaborators.join(" · ")}</dd>
              </div>
            ) : null}
            {event.reach && (
              <div>
                <dt>Reach</dt>
                <dd>{event.reach}</dd>
              </div>
            )}
          </dl>
        ) : null}
        {event.highlights?.length ? (
          <section className="event-record-topics">
            <h3>{event.highlightsTitle ?? "Highlights"}</h3>
            <ul>
              {event.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}
        {event.notes?.map((note) => (
          <p className="event-record-note" key={note}>
            {note}
          </p>
        ))}
        {event.gallery?.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${event.name} photograph ${i + 1}`}
            loading="lazy"
          />
        ))}
        {event.resourceLinks?.length || safeLink(event.websiteUrl) ? (
          <div className="event-record-links">
            {event.resourceLinks
              ?.filter((link) => safeLink(link.url))
              .map((link) => (
                <a
                  className="text-link"
                  key={link.url}
                  href={safeLink(link.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} ↗
                </a>
              ))}
            {safeLink(event.websiteUrl) && (
              <a
                className="text-link"
                href={safeLink(event.websiteUrl)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit event website ↗
              </a>
            )}
          </div>
        ) : null}
      </article>
    </Dialog>
  );
}
