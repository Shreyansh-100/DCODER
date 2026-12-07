import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { HomeFeatureEntrance } from "../components/HomeFeatureEntrance";
import { DecryptedText } from "../components/DecryptedText";
import {
  HomeFeaturePreview,
  type HomeFeatureKind,
} from "../components/HomeFeaturePreview";
const Computer = lazy(() => import("../components/Computer"));
const Terminal = lazy(() => import("../terminal/Terminal"));
export default function Home() {
  const [terminal, setTerminal] = useState(false);
  return (
    <>
      <section className="home-hero">
        <div className="hero-layout">
          <div className="hero-copy">
            <h1 className="hero-title" aria-label="D_CODER">
              <DecryptedText text="D_CODER" />
              <span className="hero-period">.</span>
            </h1>
            <p
              className="hero-tagline"
              aria-label="Think. Build. Break. Repeat."
            >
              <DecryptedText text="Think." />{" "}
              <span className="hero-emphasis">
                <DecryptedText text="Build." />
              </span>
              <br />
              <DecryptedText text="Break. Repeat." />
            </p>
          </div>
          <div className="hero-side">
            <Suspense
              fallback={
                <div className="computer computer-fallback mono">
                  <span role="status">Loading…</span>
                </div>
              }
            >
              <Computer onOpen={() => setTerminal(true)} paused={terminal} />
            </Suspense>
            <div className="home-opening-copy">
              <p>
                <DecryptedText
                  text="A place for curious minds and unfinished ideas."
                  multiline
                />
              </p>
              <p>
                <DecryptedText
                  text="We’re D_CODER, the student technical society at Delhi Technological University. Explore our collective,We work across the spectrum of research and innovation, from top-tier publications and patents to open-source projects, startups, and industry-driven initiatives"
                  multiline
                />
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="home-feature-flow">
        {[
          {
            label: "OUR DNA",
            kind: "dna",
            title: "Curiosity is our source code.",
            copy: "We are a collective of thinkers, developers, and creators who believe technology is more than just lines of code. We question the ordinary, experiment with the unknown, and turn ambitious ideas into reality. At D_CODER, learning has no boundaries, innovation is a habit, and building together is what drives us forward.",
            to: "/about",
            action: "Discover our DNA",
          },
          {
            label: "THE ARENA",
            kind: "arena",
            title: "Bring your next big question.",
copy: "From hands-on workshops and build nights to hackathons, coding challenges, and technical discussions, our events bring curious minds together to explore, experiment, and create. Discover new technologies, challenge your abilities, exchange ideas with fellow developers, and find a reason to build something you have never built before. Whether you are writing your first line of code or pushing the boundaries of what you already know, there is always something new to discover.",
to: "/events",
            action: "Step into the Arena",
          },
          {
            label: "THE LAB",
            kind: "lab",
           title: "Ideas become working things.",
  copy: "We take curiosity beyond the classroom through research, experimentation, and real-world development. From authoring research papers and attending technical conferences to exploring patentable innovations and building impactful projects, we turn ambitious ideas into meaningful contributions. Discover our research endeavours, ongoing experiments, and collaborative initiatives as we push the boundaries of technology and explore what comes next.",
  to: "/projects",
            action: "Explore the Lab",
          },
          {
  label: "THE CULTURE",
  kind: "collective",
  title: "Come for the code. Stay for the people.",
  copy: "Some of the best lessons happen outside classrooms, between late-night debugging sessions, spontaneous conversations and ideas scribbled on whiteboards. We believe in growing together, sharing what we know, learning from our failures and celebrating each other's wins. Beyond technology, D_CODER is about finding your people, forging lasting connections and creating memories that outlive your college years.",
  to: "/about",
  action: "Meet the minds behind it all",
},
        ].map((card, index) => (
          <HomeFeatureEntrance
            key={card.label}
            from={index % 2 === 0 ? "right" : "left"}
          >
            <div className="home-feature-card">
              <section className="section home-feature-content">
                <HomeFeaturePreview kind={card.kind as HomeFeatureKind} />
                <div className="home-feature-details">
                  <div className="home-feature-label mono">{card.label}</div>
                  <h2>{card.title}</h2>
                  <p>{card.copy}</p>
                  <Link className="text-link" to={card.to}>
                    {card.action} <span>↗</span>
                  </Link>
                </div>
              </section>
            </div>
          </HomeFeatureEntrance>
        ))}
      </div>
      {terminal && (
        <Suspense fallback={null}>
          <Terminal onClose={() => setTerminal(false)} />
        </Suspense>
      )}
    </>
  );
}
