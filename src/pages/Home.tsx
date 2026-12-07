import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { SideEntrance } from "../components/SideEntrance";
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
            <Suspense
              fallback={
                <div className="computer computer-fallback mono">
                  <span role="status">Loading…</span>
                </div>
              }
            >
              <Computer onOpen={() => setTerminal(true)} paused={terminal} />
            </Suspense>
            <h1 className="hero-title" aria-label="D_CODER">
              <DecryptedText text="D" />
              <span className="hero-join">
                <DecryptedText text="_" />
              </span>
              <DecryptedText text="CODER" />
              <span className="hero-period" aria-hidden="true">
                .
              </span>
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
            <div className="home-opening-copy">
              <p>
                <DecryptedText
                  text="A place for curious minds and unfinished ideas."
                  multiline
                />
              </p>
              <p>
                <DecryptedText
                  text="We’re D_CODER, the student technical society at Delhi Technological University."
                  multiline
                />
              </p>
              <p>
                <DecryptedText
                  text="We work across the spectrum of research and innovation, from top-tier publications and patents to open-source projects, startups, and industry-driven initiatives."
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
            copy: "D_CODER brings together curious students who want to explore technology and build something meaningful. We learn across disciplines, share what we discover and test ideas through collaboration. Our community is shaped by people who ask questions, try things out and make room for others to do the same.",
            to: "/about",
            action: "Discover our DNA",
          },
          {
            label: "THE ARENA",
            kind: "arena",
            title: "Bring your next big question.",
            copy: "Workshops, hackathons and coding challenges give our community a place to learn by doing. The Arena brings students together to explore new tools, exchange ideas and tackle problems as a team. Whether you are writing your first program or testing a new skill, there is room to take part and find your next challenge.",
            to: "/events",
            action: "Step into the Arena",
          },
          {
            label: "THE LAB",
            kind: "lab",
            title: "Ideas become working things.",
            copy: "The Lab turns questions into research, experiments and working prototypes. We explore scientific computing, open-source development and ideas for publications, patents and startups. Follow the work taking shape, understand the choices behind it and find a project you would like to help build.",
            to: "/projects",
            action: "Explore the Lab",
          },
          {
            label: "THE CULTURE",
            kind: "collective",
            title: "Come for the code. Stay for the people.",
            copy: "The conversations between projects matter as much as the work itself. From late-night debugging sessions to sharing advice and celebrating small wins, we make space for people to learn together. D_CODER is a place to ask for help, offer what you know and build friendships that stay with you beyond university.",
            to: "/about",
            action: "Meet the minds behind it all",
          },
        ].map((card, index) => (
          <SideEntrance
            key={card.label}
            from={index % 2 === 0 ? "right" : "left"}
          >
            <div className="home-feature-card">
              <section className="section home-feature-content">
                <HomeFeaturePreview kind={card.kind as HomeFeatureKind} />
                <div className="home-feature-details">
                  <div className="home-feature-label mono">{card.label}</div>
                  <h2>{card.title}</h2>
                  <p className="home-feature-copy">{card.copy}</p>
                  <Link className="text-link" to={card.to}>
                    {card.action} <span>↗</span>
                  </Link>
                </div>
              </section>
            </div>
          </SideEntrance>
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
