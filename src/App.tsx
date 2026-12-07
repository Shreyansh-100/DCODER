import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { NavLink, Link, Route, Routes, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { useReducedMotion } from "./components/hooks";
import { Boot } from "./components/Boot";
import { SiteGlowCursor } from "./components/SiteGlowCursor";
import { SiteLightRays } from "./components/SiteLightRays";
import { SmoothScrolling } from "./components/SmoothScrolling";
import { society } from "./data/society";
import { safeLink } from "./data/types";
const Home = lazy(() => import("./pages/Home"));
const DNA = lazy(() => import("./pages/OurDNA"));
const Arena = lazy(() => import("./pages/Arena"));
const Lab = lazy(() => import("./pages/Lab"));
const Faculty = lazy(() => import("./pages/Faculty"));
const links = [
  ["/", "Home"],
  ["/about", "Our DNA"],
  ["/events", "The Arena"],
  ["/projects", "The Lab"],
  ["/faculty", "Faculty"],
];
export default function App() {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const reduced = useReducedMotion();
  const first = useRef(true);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    const dismiss = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenu(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenu(false);
      menuButton.current?.focus();
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);
  useEffect(() => {
    setMenu(false);
    window.scrollTo(0, 0);
    document.title = `D_CODER — ${links.find(([path]) => path === location.pathname)?.[1] ?? "Not found"}`;
    if (!first.current) document.getElementById("main")?.focus();
    first.current = false;
  }, [location.pathname]);
  return (
    <>
      <SmoothScrolling />
      <SiteLightRays />
      <div id="site">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="header" ref={header}>
          <Link to="/" className="wordmark" aria-label="D_CODER home">
            <img
              className="brand-logo"
              src="/assets/brand/logo.png"
              alt=""
              width={44}
              height={44}
            />
            D<span className="blue">_</span>CODER
            <span className="logo-square" />
          </Link>
          <span className="header-affiliation mono">
            STUDENT TECHNICAL SOCIETY
            <br />
            DELHI TECHNOLOGICAL UNIVERSITY
          </span>
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle"
            aria-expanded={menu}
            aria-controls="navigation"
            onClick={() => setMenu(!menu)}
          >
            Menu {menu ? "−" : "+"}
          </button>
          <nav
            id="navigation"
            className={menu ? "open" : ""}
            aria-label="Main navigation"
          >
            {links.map(([path, name]) => (
              <NavLink end to={path} key={path}>
                {name}
                <span aria-hidden="true">↗</span>
              </NavLink>
            ))}
          </nav>
        </header>
        <main id="main" tabIndex={-1}>
          <Suspense
            fallback={<div className="route-loading mono">LOADING MODULE…</div>}
          >
            <motion.div
              key={location.pathname}
              initial={reduced ? false : { opacity: 0.5, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<DNA />} />
                <Route path="/events" element={<Arena />} />
                <Route path="/projects" element={<Lab />} />
                <Route path="/faculty" element={<Faculty />} />
                <Route
                  path="*"
                  element={
                    <section className="page-hero">
                      <p className="mono blue">404 / UNKNOWN ADDRESS</p>
                      <h1>
                        Wrong
                        <br />
                        directory.
                      </h1>
                      <Link className="button" to="/">
                        Back to Home ↗
                      </Link>
                    </section>
                  }
                />
              </Routes>
            </motion.div>
          </Suspense>
        </main>
        <footer>
          <div className="footer-top">
            <Link to="/" className="wordmark">
              <img
                className="brand-logo"
                src="/assets/brand/logo.png"
                alt=""
                width={44}
                height={44}
              />
              D<span className="blue">_</span>CODER
            </Link>
            <div className="footer-affiliation">
              <p>
                {society.affiliation}
                <br />
                {society.location}
              </p>
              <div className="footer-contact">
                {society.email && (
                  <a href={`mailto:${society.email}`}>Email ↗</a>
                )}
                {society.socials
                  ?.filter((item) => safeLink(item.url))
                  .map((item) => (
                    <a
                      key={item.label}
                      href={safeLink(item.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.label} ↗
                    </a>
                  ))}
              </div>
            </div>
            <div className="footer-links">
              {links.map(([path, name]) => (
                <Link key={path} to={path}>
                  {name} ↗
                </Link>
              ))}
            </div>
          </div>
          <div className="footer-bottom mono">
            <span>© {new Date().getFullYear()} D_CODER</span>
            <span>THINK. BUILD. BREAK. REPEAT.</span>
          </div>
        </footer>
      </div>
      <Boot />
      <SiteGlowCursor />
    </>
  );
}
