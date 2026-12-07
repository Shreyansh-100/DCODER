import type {
  ActiveProject,
  ArchiveEntry,
  Member,
  Milestone,
  SocietyEvent,
} from "./types";

// Development content; replace with verified records before publication.
export const demoHistory: Milestone[] = [
  {
    id: "demo-history-01",
    dateLabel: "2023",
    title: "A room, a whiteboard, a first idea.",
    description:
      "A handful of curious students meet after class to share side projects, sketch ideas and find collaborators.",
    image: "/assets/demo/history-01.svg",
  },
  {
    id: "demo-history-02",
    dateLabel: "2024",
    title: "From experiments to shared builds.",
    description:
      "Open build sessions become a regular habit. Students trade ideas, review code and turn unfinished sketches into small working prototypes.",
  },
  {
    id: "demo-history-03",
    dateLabel: "2025",
    title: "Make room for bigger questions.",
    description:
      "Workshops, research reading groups and a campus-wide challenge create room for bigger questions and shared experiments.",
    image: "/assets/demo/history-02.svg",
  },
  {
    id: "demo-history-04",
    dateLabel: "2026",
    title: "Keep the next chapter open.",
    description:
      "The next chapter brings collaboration across design, hardware and software, with space for new ideas and new contributors.",
  },
];

export const demoCouncil: Member[] = [
  {
    id: "demo-member-01",
    name: "Aarav Mehta",
    position: "President",
    branch: "Computer Science",
    bio: "Aarav helps connect project teams, keeps the build sessions moving and likes turning vague ideas into a useful first prototype. Interests: distributed systems, open-source tools and very opinionated code reviews.",
    photo: "/assets/demo/portrait-01.svg",
  },
  {
    id: "demo-member-02",
    name: "Maya Rao",
    position: "Vice President",
    branch: "Software Engineering",
    bio: "Maya looks after collaboration between teams and makes sure new members have somewhere to start. Interests: developer tooling, accessible interfaces and documentation that someone actually reads.",
    photo: "/assets/demo/portrait-02.svg",
  },
  {
    id: "demo-member-03",
    name: "Kabir Sethi",
    position: "Technical Lead",
    branch: "Information Technology",
    bio: "Kabir guides the engineering track, reviews architecture and helps teams ship small, dependable releases. Interests: Rust, networking and finding the one missing semicolon in a sea of complaints.",
    photo: "/assets/demo/portrait-03.svg",
  },
  {
    id: "demo-member-04",
    name: "Riya Shah",
    position: "Design Lead",
    branch: "Design Engineering",
    bio: "Riya connects interaction design with implementation, from a first wireframe to the last responsive breakpoint. Interests: typography, creative coding and interfaces that explain themselves.",
    photo: "/assets/demo/portrait-04.svg",
  },
  {
    id: "demo-member-05",
    name: "Ishaan Kapoor",
    position: "Events Lead",
    branch: "Electronics & Communication",
    bio: "Ishaan coordinates workshops and challenge formats, with a focus on making technical events approachable. Interests: embedded systems, hands-on builds and a run sheet with enough breathing room.",
    photo: "/assets/demo/portrait-05.svg",
  },
  {
    id: "demo-member-06",
    name: "Zoya Ahmed",
    position: "Research Lead",
    branch: "Mathematics & Computing",
    bio: "Zoya brings questions to the reading group and helps teams turn experiments into reproducible notes. Interests: machine learning, retrieval systems and asking what the baseline actually was.",
    photo: "/assets/demo/portrait-06.svg",
  },
  {
    id: "demo-member-07",
    name: "Dev Menon",
    position: "Community Lead",
    branch: "Computer Engineering",
    bio: "Dev makes room for first-time contributors, coordinates peer support and keeps the conversation going after a build session ends. Interests: web platforms, teaching and helpful bug reports.",
    photo: "/assets/demo/portrait-07.svg",
  },
];

export const demoEvents: SocietyEvent[] = [
  {
    id: "demo-event-01",
    name: "Build Night 01",
    date: "2026-11-21",
    category: "Hackathon",
    shortDescription:
      "One evening, one small idea, one working prototype. A overnight build sprint.",
    fullDescription:
      "Build Night brings small teams together to choose a problem, sketch a solution and ship a prototype before the final show-and-tell.",
    coverImage: "/assets/demo/event-01.svg",
    gallery: ["/assets/demo/gallery-01.svg", "/assets/demo/gallery-02.svg"],
    highlights: [
      "format: teams of two to four",
      "tracks: campus tools, creative coding and developer experience",
      "schedule: kickoff, build session, review and showcase",
    ],
    websiteUrl: "https://example.com/#demo-build-night",
  },
  {
    id: "demo-event-02",
    name: "Web, From First Principles",
    date: "2026-10-17",
    category: "Workshop",
    shortDescription:
      "Build a responsive interface from semantic HTML to a finished interaction.",
    fullDescription:
      "The session moves from document structure and layout to accessible controls, browser performance and a small deployable project.",
    coverImage: "/assets/demo/event-02.svg",
    gallery: ["/assets/demo/gallery-03.svg"],
    highlights: [
      "Semantic HTML and a responsive grid",
      "Keyboard and screen-reader considerations",
      "A small project to finish independently",
    ],
    websiteUrl: "https://example.com/#demo-web-workshop",
  },
  {
    id: "demo-event-03",
    name: "Debug Derby",
    date: "2026-09-26",
    category: "Competition",
    shortDescription:
      "Find the bug, explain the fix, defend the trade-off. A debugging challenge.",
    fullDescription:
      "Participants work through a sequence of broken programmes, explain the causes and compare solutions across logic, concurrency and performance.",
    coverImage: "/assets/demo/event-03.svg",
    highlights: [
      "rounds: logic, concurrency and performance",
      "Individual and paired debugging tasks",
      "A closing walkthrough of alternative fixes",
    ],
    websiteUrl: "https://example.com/#demo-debug-derby",
  },
  {
    id: "demo-event-04",
    name: "Systems After Hours",
    date: "2026-08-29",
    category: "Meetup",
    shortDescription:
      "A relaxed reading circle for databases, operating systems and the questions in between.",
    fullDescription:
      "Short technical talks lead into open discussion and a reading list for the next session.",
    coverImage: "/assets/demo/event-04.svg",
    highlights: ["Two short talks", "Open questions and peer discussion"],
    websiteUrl: "https://example.com/#demo-systems-meetup",
  },
  {
    id: "demo-event-05",
    name: "Hardware / Software",
    date: "2026-07-18",
    category: "Workshop",
    shortDescription:
      "A hands-on session connecting sensors, tiny computers and the browser.",
    fullDescription:
      "Teams connect a sensor feed to a web dashboard, explore a basic protocol, inspect incoming data and design a useful display.",
    coverImage: "/assets/demo/event-05.svg",
    gallery: ["/assets/demo/gallery-02.svg"],
    highlights: [
      "serial and network protocols",
      "A small dashboard with live-state feedback",
      "Documentation and a short handover",
    ],
    websiteUrl: "https://example.com/#demo-hardware-workshop",
  },
  {
    id: "demo-event-06",
    name: "Open Source Saturday",
    date: "2026-06-13",
    category: "Meetup",
    shortDescription:
      "Read an unfamiliar repository, make a useful change and write a clear pull request.",
    fullDescription:
      "First-time contributors pair with reviewers to walk through issue selection, local setup, a focused patch and a clear description of the change.",
    coverImage: "/assets/demo/event-06.svg",
    highlights: [
      "Finding an approachable issue",
      "Reading tests and reproducing a bug",
      "Writing a concise contribution note",
    ],
    websiteUrl: "https://example.com/#demo-open-source",
  },
  {
    id: "demo-event-07",
    name: "Campus Compute Challenge",
    date: "2026-04-25",
    category: "Competition",
    shortDescription:
      "A challenge in algorithms, resource limits and explaining your reasoning.",
    fullDescription:
      "Teams compare correct solutions under different resource constraints, balancing time, memory and readability.",
    coverImage: "/assets/demo/event-07.svg",
    gallery: ["/assets/demo/gallery-01.svg"],
    highlights: [
      "Three problem sets",
      "Time and memory trade-offs",
      "A review of readable, maintainable solutions",
    ],
    websiteUrl: "https://example.com/#demo-compute-challenge",
  },
  {
    id: "demo-event-08",
    name: "Prototype Weekend",
    date: "2026-03-14",
    category: "Hackathon",
    shortDescription:
      "An end-to-end sprint: a problem statement, a prototype and a working build.",
    fullDescription:
      "Teams define a narrow problem, choose a measurable outcome and show what works alongside what still needs attention.",
    coverImage: "/assets/demo/event-08.svg",
    gallery: ["/assets/demo/gallery-02.svg", "/assets/demo/gallery-03.svg"],
    highlights: [
      "theme: tools for student life",
      "A midway design and engineering review",
      "A final walkthrough with next steps",
    ],
    websiteUrl: "https://example.com/#demo-prototype-weekend",
  },
];

export const demoArchive: ArchiveEntry[] = [
  {
    id: "demo-archive-01",
    type: "project",
    title: "Campus Atlas",
    summary:
      "A campus navigation tool with accessible routes and useful place information.",
    details:
      "Campus Atlas combines a searchable place directory with a simple route view, making campus information easier to find and use.",
    date: "November 2026",
    image: "/assets/demo/work-01.svg",
    contributors: ["Aarav Mehta", "Riya Shah"],
    outcome: "prototype completed",
    url: "https://example.com/#demo-campus-atlas",
  },
  {
    id: "demo-archive-02",
    type: "research",
    title: "Small Models, Useful Answers",
    summary:
      "A study of retrieval quality, response time and evaluation on a small document collection.",
    details:
      "A research exploration of retrieval quality, response time and evaluation on a small document collection.",
    date: "October 2026",
    image: "/assets/demo/work-02.svg",
    contributors: ["Zoya Ahmed", "Kabir Sethi"],
    abstract:
      "A comparison of retrieval approaches for a small student handbook, covering an evaluation set, a keyword baseline and a qualitative review of errors.",
    venue: "Student Research Notes",
    outcome: "research note",
    url: "https://example.com/#demo-retrieval-note",
  },
  {
    id: "demo-archive-03",
    type: "competition",
    title: "Packet Sprint",
    summary:
      "A networking challenge entry exploring latency, message ordering and failure recovery.",
    details:
      "A networking challenge exploring latency, message ordering and failure recovery, with an emphasis on clear trade-offs.",
    date: "September 2026",
    contributors: ["Kabir Sethi", "Dev Menon"],
    outcome: "finalist entry",
    image: "/assets/demo/work-03.svg",
    url: "https://example.com/#demo-packet-sprint",
  },
  {
    id: "demo-archive-04",
    type: "initiative",
    title: "The First Contribution",
    summary:
      "A peer programme helping new contributors make and explain their first useful patch.",
    details:
      "A peer programme with a repository walkthrough, a guided issue and a useful code review for new contributors.",
    date: "August 2026",
    contributors: ["Maya Rao", "Dev Menon"],
    outcome: "programme outline",
    url: "https://example.com/#demo-first-contribution",
  },
  {
    id: "demo-archive-05",
    type: "research",
    title: "Interfaces Under Constraint",
    summary:
      "A note on readable interfaces for slow networks and low-power devices.",
    details:
      "A research exploration of readable interfaces for slow networks and low-power devices.",
    date: "June 2026",
    contributors: ["Riya Shah", "Zoya Ahmed"],
    abstract:
      "An exploration of text readability, input feedback and perceived loading time on constrained devices, with a focus on practical interface design.",
    venue: "Design & Systems Journal",
    outcome: "draft",
    url: "https://example.com/#demo-interface-note",
  },
];

export const demoProjects: ActiveProject[] = [
  {
    id: "demo-project-01",
    title: "Signal Desk",
    summary:
      "A shared dashboard for student projects, milestones and the next useful task.",
    details:
      "Signal Desk explores how a small team can keep an understandable project overview without adding a heavy process.",
    status: "Prototype",
    contributors: ["Maya Rao", "Dev Menon"],
    objectives: [
      "Make current work and ownership easy to scan",
      "Keep progress updates lightweight",
      "Provide a clear handover for the next contributor",
    ],
    technologies: ["TypeScript", "React", "Local data"],
    collaboration:
      "collaboration brief: frontend design, accessibility reviews and documentation.",
    url: "https://example.com/#demo-signal-desk",
  },
  {
    id: "demo-project-02",
    title: "Tiny Telemetry",
    summary:
      "A sensor-to-screen pipeline that makes device state understandable at a glance.",
    details:
      "A hardware and software prototype exploring a stream of environmental readings, a compact message format and a responsive dashboard with useful failure states.",
    status: "In development",
    contributors: ["Ishaan Kapoor", "Kabir Sethi"],
    objectives: [
      "Define a minimal, documented protocol",
      "Show fresh, stale and unavailable readings clearly",
      "Create a reproducible local demonstration",
    ],
    technologies: ["MicroPython", "Web Serial", "TypeScript"],
    collaboration:
      "collaboration brief: embedded systems, data visualisation and test fixtures..",
    url: "https://example.com/#demo-tiny-telemetry",
  },
  {
    id: "demo-project-03",
    title: "Paper Trail",
    summary:
      "A reading companion for notes, citations and questions worth following up.",
    details:
      "Paper Trail investigates a reading workflow with a small document collection, searchable notes and transparent citations.",
    status: "Research",
    contributors: ["Zoya Ahmed", "Aarav Mehta"],
    objectives: [
      "Keep source context beside each note",
      "Compare a simple keyword baseline with retrieval",
      "Document limitations before adding complexity",
    ],
    technologies: ["Python", "SQLite", "React"],
    collaboration:
      "collaboration brief: retrieval evaluation, research notes and interface design.",
    url: "https://example.com/#demo-paper-trail",
  },
  {
    id: "demo-project-04",
    title: "Patchwork",
    summary:
      "A collection of small, approachable issues for first-time contributors.",
    details:
      "Patchwork turns a larger repository into a guided set of independent starter tasks, with setup notes, acceptance criteria and clear review expectations.",
    status: "Planning",
    contributors: ["Riya Shah", "Dev Menon"],
    objectives: [
      "Write setup steps that work on a clean machine",
      "Keep starter tasks focused and independently testable",
      "Make contribution reviews useful and welcoming",
    ],
    technologies: ["Markdown", "GitHub Actions", "TypeScript"],
    collaboration:
      "collaboration brief: documentation, test design and tooling.",
    url: "https://example.com/#demo-patchwork",
  },
];

export const demoContact = {
  email: "contact@dcoder.example",
  socials: [
    {
      label: "community",
      url: "https://example.com/#demo-community",
    },
    {
      label: "repository",
      url: "https://example.com/#demo-repository",
    },
  ],
};
