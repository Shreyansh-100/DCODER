import { lazy, Suspense, useState } from "react";
import { archive } from "../data/archive";
import { projects } from "../data/projects";
import { society } from "../data/society";
import type { ActiveProject, ArchiveEntry } from "../data/types";
import { WorkRecord } from "../components/WorkRecord";
import { Empty } from "../components/Reveal";
import { LabProjectStack } from "../components/LabProjectStack";
import { DecryptedText } from "../components/DecryptedText";
const Guardian = lazy(() => import("../components/Guardian"));
export default function Lab() {
  const [selected, setSelected] = useState<ArchiveEntry | ActiveProject | null>(
    null,
  );
  return (
    <>
      <Suspense fallback={null}>
        <Guardian />
      </Suspense>
      <section className="page-hero lab-hero">
        <div className="section-label mono">
          <span className="blue">THE LAB</span>
        </div>
        <h1 aria-label="Always in the making">
          <DecryptedText text="Always" />
          <br />
          <span>
            <DecryptedText text="in the" />{" "}
            <span className="hero-emphasis">
              <DecryptedText text="making" />
            </span>
          </span>
          <span className="hero-caret" aria-hidden="true">
            _
          </span>
        </h1>
        <div className="page-intro">
          <p>
            <DecryptedText
              text="An idea becomes useful when someone starts building it."
              multiline
            />
          </p>
          <p>
            <DecryptedText
              text="The Lab brings together our projects, research notes and experiments in progress. Explore the decisions behind the work, see what’s taking shape, and find a problem you’d like to help solve."
              multiline
            />
          </p>
        </div>
      </section>
      <section className="section lab-work-section lab-archive">
        <div className="section-label mono">
          <span className="blue">THE RECORD</span>
        </div>
        <h2>
          Work that
          <br />
          <span className="muted">leaves a trace.</span>
        </h2>
        {archive.length ? (
          <LabProjectStack
            entries={archive}
            variant="archive"
            onSelect={setSelected}
          />
        ) : (
          <Empty
            label="ARCHIVE / VERIFIED WORK PENDING"
            title="Evidence before accolades."
          >
            Completed projects, competition results and publications will be
            added when official records are available.
          </Empty>
        )}
      </section>
      <section className="section lab-work-section lab-current">
        <div className="section-label mono">
          <span className="blue">CURRENT WORK</span>
        </div>
        <h2>
          What we’re currently
          <br />
          <span className="muted">working on.</span>
        </h2>
        {projects.length ? (
          <LabProjectStack entries={projects} onSelect={setSelected} />
        ) : (
          <Empty
            label="PROJECT REGISTER / AWAITING DETAILS"
            title="The next build starts with a question."
          >
            Active projects and collaboration opportunities will appear here
            once their scope and status are confirmed.
          </Empty>
        )}
      </section>
      <section className="section collaboration">
        <h2>
          Build
          <br />
          with us<span className="blue">↗</span>
        </h2>
        <div className="collaboration-bottom">
          <p>
            Interested in research, engineering
            <br />
            or building something new?
          </p>
          {society.email ? (
            <a className="button" href={`mailto:${society.email}`}>
              Start a conversation ↗
            </a>
          ) : (
            <p className="contact-pending mono">
              OFFICIAL COLLABORATION CONTACT
              <br />
              TO BE ANNOUNCED
            </p>
          )}
        </div>
      </section>
      {selected && (
        <WorkRecord work={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
