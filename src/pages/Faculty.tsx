import { useState } from "react";
import { Link } from "react-router-dom";
import { faculty } from "../data/faculty";
import type { Member } from "../data/types";
import { CouncilCarousel } from "../components/CouncilCarousel";
import { MemberProfile } from "../components/MemberProfile";
import { DecryptedText } from "../components/DecryptedText";

export default function Faculty() {
  const [selected, setSelected] = useState<Member | null>(null);
  return (
    <>
      <section className="page-hero faculty-hero">
        <div className="section-label mono">
          <span className="blue">FACULTY</span>
        </div>
        <h1 aria-label="Guidance. Possibility.">
          <DecryptedText text="Guidance." />
          <br />
          <span className="hero-emphasis">
            <DecryptedText text="Possibility." />
          </span>
        </h1>
        <div className="page-intro">
          <p>
            <DecryptedText
              text="Different perspectives. A shared commitment to helping ideas grow."
              multiline
            />
          </p>
          <p>
            <DecryptedText
              text="Our faculty mentors bring experience, thoughtful questions and a wider view to student-led work. Meet the people who help connect curiosity with a clear direction, from early experiments to research and engineering projects."
              multiline
            />
          </p>
        </div>
      </section>
      <section className="section faculty-team">
        <div className="section-label mono">
          <span className="blue">OUR MENTORS</span>
        </div>
        <h2>
          Experience that
          <br />
          <span className="muted">moves ideas forward.</span>
        </h2>
        {faculty.length ? (
          <CouncilCarousel
            label="Faculty mentors"
            layout="three"
            members={faculty}
            onSelect={setSelected}
            paused={selected !== null}
          />
        ) : (
          <p>Faculty profiles will be added here.</p>
        )}
        <Link to="/projects" className="section-next">
          Explore the Lab <span>↗</span>
        </Link>
      </section>
      {selected && (
        <MemberProfile member={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
