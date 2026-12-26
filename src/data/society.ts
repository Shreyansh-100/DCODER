import type { Society } from "./types";
export const society: Society = {
  name: "D_CODER",
  affiliation: "Delhi Technological University",
  location: "Delhi, India",
  tagline: "Think. Build. Break. Repeat.",
  activities: [
    {
      title: "Development",
      description:
        "From the first line to the final build. Explore the engineering archive in The Lab.",
      route: "/projects",
    },
    {
      title: "Technical events",
      description:
        "Hackathons, workshops, competitions and meetups in The Arena.",
      route: "/events",
    },
    {
      title: "Research & innovation",
      description:
        "Questions worth asking. Ideas worth testing. Research and current work belong in The Lab.",
      route: "/projects",
    },
    {
      title: "Collaboration",
      description:
        "Good things start with a conversation. Explore the collective behind D_CODER.",
      route: "/about",
    },
  ],
};
