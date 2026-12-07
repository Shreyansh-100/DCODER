import type { SocietyEvent } from "./types";

export const events: SocietyEvent[] = [
  {
    id: "virtual-treasure-hunt",
    name: "Virtual Treasure Hunt",
    date: "2019",
    status: "past",
    category: "Technical Competition",
    shortDescription:
      "A puzzle-led competition combining logical reasoning and technical problem-solving, with approximately 600 participants.",
    fullDescription:
      "An interactive competition designed to challenge participants through logical reasoning, technical puzzles and problem-solving activities. The event attracted approximately 600 participants, encouraging competitive learning and analytical thinking.",
    reach: "Approximately 600 participants",
    coverImage: "/assets/events/virtual-treasure-hunt.svg",
  },
  {
    id: "code-to-school",
    name: "Code to School",
    date: "2020",
    dateLabel: "Documented by 2020",
    status: "past",
    category: "Educational Outreach",
    shortDescription:
      "An introduction to programming and computational thinking for approximately 500 students across more than 20 schools.",
    fullDescription:
      "An educational initiative aimed at introducing school students to programming, computational thinking and technology. The initiative reached approximately 500 students across more than 20 schools, making technical education more accessible.",
    reach: "Approximately 500 students across more than 20 schools",
    coverImage: "/assets/events/code-to-school.svg",
  },
  {
    id: "techquest-2020",
    name: "TECHQUEST 2020",
    date: "2020",
    status: "past",
    category: "Technical Festival",
    shortDescription:
      "An online festival of competitive programming, innovation challenges, technical puzzles and creative competitions.",
    fullDescription:
      "An online technical festival featuring competitive programming, innovation challenges, technical puzzles and creative competitions, providing students with opportunities to demonstrate their technical and analytical abilities.",
    highlightsTitle: "Featured competitions",
    highlights: [
      "D_Code IT",
      "Dcode Your Thoughts",
      "Code Hunt",
      "Technical humour competitions",
      "Coding crosswords",
    ],
    coverImage: "/assets/events/techquest-2020.svg",
  },
  {
    id: "senior-se-mulaqaat",
    name: "Senior Se Mulaqaat",
    date: "2020",
    status: "past",
    category: "Mentorship & Networking",
    shortDescription:
      "Conversations between juniors and seniors about technical skills, career opportunities, academic development and professional growth.",
    fullDescription:
      "An interactive mentorship initiative connecting junior students with experienced seniors to discuss career opportunities, technical skills, academic development and professional growth. The initiative encouraged peer-to-peer learning and meaningful connections across academic batches.",
    coverImage: "/assets/events/senior-se-mulaqaat.svg",
  },
  {
    id: "hpc-ams-2025",
    name: "High Performance Computing and its Applications in Material Science (HPC-AMS)",
    shortName: "HPC-AMS",
    date: "2025-10-06",
    endDate: "2025-10-17",
    dateLabel: "6–17 October 2025",
    status: "past",
    category: "Faculty Development Programme & Technical Training",
    shortDescription:
      "A two-week programme connecting high-performance computing, AI and computational material science, with C-DAC Pune.",
    fullDescription:
      "A two-week interdisciplinary training programme exploring advanced computational techniques and their applications in scientific research. The programme brought together academic and technical expertise to promote practical learning in high-performance computing, artificial intelligence and computational material science.",
    collaborators: ["Delhi Technological University", "C-DAC, Pune"],
    notes: ["Additional institutional participation is awaiting confirmation."],
    highlightsTitle: "Key areas covered",
    highlights: [
      "High-performance computing",
      "Parallel programming and OpenMP",
      "Linux and SLURM",
      "Computational material science",
      "Density Functional Theory",
      "Machine learning applications",
      "Scientific simulation tools",
    ],
    resourceLinks: [
      {
        label: "Official Annual Report 2025–26",
        url: "https://drive.google.com/file/d/1Ax3dE6-JO_z17GbS3WeymflDJR9IpYsR/view",
      },
    ],
    coverImage: "/assets/events/hpc-ams-2025.svg",
  },
  {
    id: "council-recruitment-2026",
    name: "Council Recruitment 2026–27",
    date: "2026",
    status: "past",
    category: "Recruitment & Community Building",
    shortDescription:
      "An invitation to students across disciplines to contribute to research, development, technical activities and society operations.",
    fullDescription:
      "A recruitment initiative focused on identifying motivated students across disciplines to contribute to research, development, technical activities and society operations. The initiative reflects D_CODER’s commitment to building a multidisciplinary community driven by curiosity, collaboration and innovation.",
    resourceLinks: [
      {
        label: "Event photographs",
        url: "https://drive.google.com/drive/folders/1cuLTK7T8-Sv4etqoYgpvKVdQNLgKZUh1",
      },
    ],
    coverImage: "/assets/events/council-recruitment-2026.svg",
  },
  {
    id: "dtu-project-grid",
    name: "DTU × Project GRID",
    status: "upcoming",
    provisionalTitle: true,
    category: "Innovation & Entrepreneurship",
    collaborators: ["Project GRID"],
    shortDescription:
      "An upcoming collaboration exploring ideation, product development and industry mentorship for student innovators.",
    fullDescription:
      "A collaborative initiative aimed at fostering entrepreneurial thinking, technological innovation and practical problem-solving among students. The programme seeks to connect aspiring innovators with experienced mentors and provide a structured environment for transforming early-stage ideas into viable solutions.",
    highlightsTitle: "Key focus areas",
    highlights: [
      "Innovation and ideation",
      "Entrepreneurial thinking",
      "Product development",
      "Industry mentorship",
      "Collaborative problem-solving",
    ],
    coverImage: "/assets/events/dtu-project-grid.svg",
  },
  {
    id: "dtu-gradcircle",
    name: "DTU × GradCircle",
    status: "upcoming",
    provisionalTitle: true,
    category: "Entrepreneurship, Innovation & Professional Development",
    collaborators: ["GradCircle"],
    shortDescription:
      "An upcoming programme connecting entrepreneurial ideas, interdisciplinary innovation and professional mentorship.",
    fullDescription:
      "An upcoming collaborative programme designed to expose students to entrepreneurial opportunities, interdisciplinary innovation and professional mentorship. The initiative aims to bring together aspiring entrepreneurs, technical innovators and experienced professionals to encourage impactful ideas and meaningful collaborations.",
    notes: ["Sponsorship arrangements are awaiting confirmation."],
    highlightsTitle: "Key focus areas",
    highlights: [
      "Entrepreneurship and venture development",
      "Professional mentorship",
      "Interdisciplinary collaboration",
      "Innovation-driven learning",
      "Academic and industry networking",
    ],
    coverImage: "/assets/events/dtu-gradcircle.svg",
  },
];

export function eventDateLabel(event: SocietyEvent) {
  if (event.dateLabel) return event.dateLabel;
  if (!event.date) return "Date to be announced";
  if (/^\d{4}$/.test(event.date)) return event.date;
  return new Date(event.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
