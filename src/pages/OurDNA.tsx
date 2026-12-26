import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { council } from "../data/council";
import { history } from "../data/history";
import type { Member } from "../data/types";
import { MemberProfile } from "../components/MemberProfile";
import { Empty, Reveal } from "../components/Reveal";
import { CouncilCarousel } from "../components/CouncilCarousel";
import { DecryptedText } from "../components/DecryptedText";
import { TimelineCard } from "../components/TimelineCard";
export default function OurDNA() {
  const [selected, setSelected] = useState<Member | null>(null);
  const { hash } = useLocation();
  useEffect(() => {
    if (hash !== "#council") return;
    const frame = requestAnimationFrame(() => {
      const section = document.getElementById("council");
      section?.scrollIntoView();
      section?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  return (
    <>
      <section className="page-hero">
        <div className="section-label mono">
          <span className="blue">OUR DNA</span>
        </div>
        <h1 aria-label="Built on curiosity.">
          <DecryptedText text="Built on" />
          <br />
          <span className="hero-emphasis">
            <DecryptedText text="curiosity." />
          </span>
        </h1>
        <div className="page-intro">
          <p>
            <DecryptedText
              text="A collective of builders at DTU, brought together by a shared instinct to ask what if?"
              multiline
            />
          </p>
          <p>
            <DecryptedText
              text="We connect software, hardware, design and research through open conversations and shared projects. Get to know our story, the people behind the work, and the ideas that keep us moving."
              multiline
            />
          </p>
        </div>
      </section>
      <section className="section">
        <div className="section-label mono">
          <span className="blue">OUR STORY</span>
        </div>
        <Reveal>
          <h2>
            The Journey
            <br />
            <span className="muted">So Far</span>
          </h2>
        </Reveal>
        <div
          className={`timeline${history.length ? " timeline--alternating" : ""}`}
        >
          {history.length ? (
            history.map((item) => (
              <Reveal key={item.id} className="timeline-entry">
                <TimelineCard milestone={item} />
              </Reveal>
            ))
          ) : (
            <Empty
              label="HISTORY / AWAITING OFFICIAL RECORDS"
              title="The story is still being documented."
            >
              Verified milestones and archival material will appear here. No
              founding dates or history have been supplied yet.
            </Empty>
          )}
        </div>
      </section>
      <section id="council" className="section council" tabIndex={-1}>
        <div className="section-label mono">
          <span className="blue">CORE COUNCIL</span>
        </div>
        <h2>
          Different minds.
          <br />
          <span className="muted">Shared direction.</span>
        </h2>
        {council.length ? (
          <CouncilCarousel
            members={council}
            onSelect={setSelected}
            paused={selected !== null}
          />
        ) : (
          <p>Council profiles will be added here.</p>
        )}
        <Link to="/events" className="section-next">
          Into the Arena <span>↗</span>
        </Link>
      </section>
      {selected && (
        <MemberProfile member={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
