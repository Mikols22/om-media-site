import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/events-larken-associates";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/events-larken-associates/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/events-larken-associates.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "events-larken-associates",
  title: "Events — Larken Associates",
  description:
    "Company events for Larken Associates — a holiday party, the 60th-anniversary picnic and a recent celebration in Bethlehem.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-18",
      source: { system: "hdphotohub", siteId: 2696909 },
    },
    {
      id: "s2397374",
      label: "July 2025",
      date: "2025-07-24",
      source: { system: "hdphotohub", siteId: 2397374 },
    },
    {
      id: "s1890508",
      label: "December 2024",
      date: "2024-12-12",
      source: { system: "hdphotohub", siteId: 1890508 },
    },
  ],

  locality: "Bethlehem, PA",

  industries: ["events", "commercial"],
  services: ["Event photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Client",
    },
  ],

  intro: [
    "Larken's events range from a black-tie holiday party to a summer picnic on a hillside, and each needs the same thing: everyone photographed, the room captured, and enough candids to tell the story afterwards.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Events — Larken Associates — photo 1"),
    image("main", "02-photo-02.jpg", "Events — Larken Associates — photo 2"),
    image("main", "03-photo-03.jpg", "Events — Larken Associates — photo 3"),
    image("main", "04-photo-04.jpg", "Events — Larken Associates — photo 4"),
    image("main", "05-photo-05.jpg", "Events — Larken Associates — photo 5"),
    image("main", "06-photo-06.jpg", "Events — Larken Associates — photo 6"),
    image("main", "07-photo-07.jpg", "Events — Larken Associates — photo 7"),
    image("main", "08-photo-08.jpg", "Events — Larken Associates — photo 8"),
    image("s2397374", "01-photo-01.jpg", "Events — Larken Associates — photo 1"),
    image("s2397374", "02-photo-02.jpg", "Events — Larken Associates — photo 2"),
    image("s2397374", "03-photo-03.jpg", "Events — Larken Associates — photo 3"),
    image("s2397374", "04-photo-04.jpg", "Events — Larken Associates — photo 4"),
    image("s2397374", "05-photo-05.jpg", "Events — Larken Associates — photo 5"),
    image("s2397374", "06-photo-06.jpg", "Events — Larken Associates — photo 6"),
    image("s2397374", "07-photo-07.jpg", "Events — Larken Associates — photo 7"),
    image("s2397374", "08-photo-08.jpg", "Events — Larken Associates — photo 8"),
    image("s1890508", "01-photo-01.jpg", "Events — Larken Associates — photo 1"),
    image("s1890508", "02-photo-02.jpg", "Events — Larken Associates — photo 2"),
    image("s1890508", "03-photo-03.jpg", "Events — Larken Associates — photo 3"),
    image("s1890508", "04-photo-04.jpg", "Events — Larken Associates — photo 4"),
    image("s1890508", "05-photo-05.jpg", "Events — Larken Associates — photo 5"),
    image("s1890508", "06-photo-06.jpg", "Events — Larken Associates — photo 6"),
    image("s1890508", "07-photo-07.jpg", "Events — Larken Associates — photo 7"),
    image("s1890508", "08-photo-08.jpg", "Events — Larken Associates — photo 8"),
  ],
};
