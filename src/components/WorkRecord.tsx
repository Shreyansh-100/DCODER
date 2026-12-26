import { useId } from "react";
import { Dialog } from "./Dialog";
import { LabWorkVisual, type LabWork } from "./LabWorkVisual";
import { safeLink } from "../data/types";
import "./WorkRecord.css";

export function WorkRecord({
  work,
  onClose,
}: {
  work: LabWork;
  onClose: () => void;
}) {
  const titleId = useId();
  const archived = "type" in work;
  const photo = archived ? work.photo : undefined;
  const domain = archived ? work.category : work.domain;
  const status = archived ? (work.outcome ?? work.type) : work.status;
  const [mainStatus, ...secondaryStatus] = status.split(" | ");
  const words = work.title.split(" ");
  const emphasis = words.pop();
  const paragraphs = (work.details ?? work.summary).split(/\n\s*\n/);
  return (
    <Dialog
      title={
        archived ? "THE LAB / COMPLETED WORK" : "THE LAB / RESEARCH IN PROGRESS"
      }
      labelledBy={titleId}
      onClose={onClose}
      className={`lab-record-dialog lab-record-dialog--${archived ? "archive" : "current"}`}
    >
      <article className="lab-record">
        <header className="lab-record-header">
          <div>
            {domain && <p className="lab-record-domain mono">{domain}</p>}
            <h2 id={titleId}>
              {words.join(" ")} <span>{emphasis}</span>
            </h2>
          </div>
          <div className="lab-record-result">
            <span className="mono">{archived ? "Recognition" : "Status"}</span>
            <strong>{mainStatus}</strong>
            {secondaryStatus.map((status) => (
              <p key={status}>{status}</p>
            ))}
            {archived && work.date && <p>{work.date}</p>}
          </div>
        </header>
        <div className="lab-record-main">
          <figure
            className={
              photo
                ? "lab-record-figure lab-record-figure--photo"
                : "lab-record-figure"
            }
            aria-hidden={photo ? undefined : true}
          >
            <LabWorkVisual work={work} />
            {photo && (
              <figcaption className="lab-photo-caption">
                {photo.caption}
                <small>
                  <a
                    href={photo.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {photo.author}
                  </a>
                  {" · "}
                  <a
                    href={photo.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {photo.license}
                  </a>
                  {" · Resized and reformatted"}
                </small>
              </figcaption>
            )}
          </figure>
          <section className="lab-record-story">
            <h3>{archived ? "The work behind it" : "Research focus"}</h3>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </section>
        </div>
        {"confidentialityNote" in work && work.confidentialityNote && (
          <aside className="lab-record-note">
            <h3>Intellectual property</h3>
            <p>{work.confidentialityNote}</p>
          </aside>
        )}
        {archived && work.image && (
          <img className="lab-record-image" src={work.image} alt={work.title} />
        )}
        {work.contributors?.length ||
        (archived && (work.abstract || work.venue || work.doi)) ||
        (!archived &&
          (work.objectives?.length ||
            work.technologies?.length ||
            work.collaboration)) ? (
          <section className="lab-record-extra">
            {work.contributors?.length ? (
              <div>
                <h3>Contributors</h3>
                <p>{work.contributors.join(", ")}</p>
              </div>
            ) : null}
            {archived && work.abstract && (
              <div>
                <h3>Abstract</h3>
                <p>{work.abstract}</p>
              </div>
            )}
            {archived && work.venue && (
              <div>
                <h3>Venue</h3>
                <p>{work.venue}</p>
              </div>
            )}
            {archived && work.doi && (
              <div>
                <h3>DOI</h3>
                <p>{work.doi}</p>
              </div>
            )}
            {!archived && work.objectives?.length ? (
              <div>
                <h3>Objectives</h3>
                <ul>
                  {work.objectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {!archived && work.technologies?.length ? (
              <div>
                <h3>Technologies</h3>
                <p>{work.technologies.join(" / ")}</p>
              </div>
            ) : null}
            {!archived && work.collaboration && (
              <div>
                <h3>Collaboration</h3>
                <p>{work.collaboration}</p>
              </div>
            )}
          </section>
        ) : null}
        {safeLink(work.url) && (
          <div className="lab-record-actions">
            <a
              className="text-link"
              href={safeLink(work.url)}
              target="_blank"
              rel="noopener noreferrer"
            >
              View source ↗
            </a>
          </div>
        )}
      </article>
    </Dialog>
  );
}
