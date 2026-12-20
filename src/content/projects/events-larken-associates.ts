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
    "Event photography for Larken Associates — holiday parties, the summer company picnic and team celebrations from 2024 to 2025.",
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
    "OM Media has covered Larken Associates’ company events since 2024.",
    "The sets move from festive holiday parties with live music and dancing to the summer picnic under the tent.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Holiday party in a warm venue with a stage"),
    image("main", "02-photo-02.jpg", "Guests chatting at a table"),
    image("main", "03-photo-03.jpg", "Guest dancing at the holiday party"),
    image("main", "04-photo-04.jpg", "Party guests at a festive table"),
    image("main", "05-photo-05.jpg", "Guests dancing to the band"),
    image("main", "06-photo-06.jpg", "Guests in party dresses celebrating"),
    image("main", "07-photo-07.jpg", "Group of guests laughing together"),
    image("main", "08-photo-08.jpg", "Dance floor at the holiday party"),
    image("s2397374", "01-photo-01.jpg", "Guests under the picnic tent"),
    image("s2397374", "02-photo-02.jpg", "Band playing at the summer picnic"),
    image("s2397374", "03-photo-03.jpg", "Guests by the stage"),
    image("s2397374", "04-photo-04.jpg", "Guest at the picnic"),
    image("s2397374", "05-photo-05.jpg", "Families under the tent"),
    image("s2397374", "06-photo-06.jpg", "Coworkers smiling at the picnic"),
    image("s2397374", "07-photo-07.jpg", "Open field and hills beyond the picnic"),
    image("s2397374", "08-photo-08.jpg", "Group photo outside the tent"),
    image("s1890508", "01-photo-01.jpg", "Couple posing at the holiday party"),
    image("s1890508", "02-photo-02.jpg", "Guest on the dance floor"),
    image("s1890508", "03-photo-03.jpg", "Party under string lights"),
    image("s1890508", "04-photo-04.jpg", "Guests celebrating in red and black"),
    image("s1890508", "05-photo-05.jpg", "Coworkers posing for a group photo"),
    image("s1890508", "06-photo-06.jpg", "Dance floor full of guests"),
    image("s1890508", "07-photo-07.jpg", "Team group photo at the party"),
    image("s1890508", "08-photo-08.jpg", "Speaker addressing the room"),
  ],
};
