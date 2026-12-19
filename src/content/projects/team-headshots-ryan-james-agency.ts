import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/team-headshots-ryan-james-agency";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/team-headshots-ryan-james-agency/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/team-headshots-ryan-james-agency.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "team-headshots-ryan-james-agency",
  title: "Team Headshots — Ryan James Agency",
  description:
    "Headshot days for the Ryan James Agency across its New Jersey offices — matching navy backdrops so every portrait sits together on the team page.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-26",
      source: { system: "hdphotohub", siteId: 2770813 },
    },
    {
      id: "s2677824",
      label: "December 2025",
      date: "2025-12-03",
      source: { system: "hdphotohub", siteId: 2677824 },
    },
    {
      id: "s2523254",
      label: "September 2025",
      date: "2025-09-22",
      source: { system: "hdphotohub", siteId: 2523254 },
    },
    {
      id: "s1870496",
      label: "December 2024",
      date: "2024-12-15",
      source: { system: "hdphotohub", siteId: 1870496 },
    },
  ],

  locality: "Cranford, NJ",

  industries: ["headshots", "commercial"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Ryan James Agency",
      role: "Client",
    },
  ],

  intro: [
    "The agency has grown office by office, so the headshots have been shot the same way each time: the same mottled navy backdrop, the same light, the same crop. New hires slot straight in beside people photographed years earlier. One visit also took in candid team pictures around the Cranford office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team Headshots — Ryan James Agency — photo 1"),
    image("main", "02-photo-02.jpg", "Team Headshots — Ryan James Agency — photo 2"),
    image("main", "03-photo-03.jpg", "Team Headshots — Ryan James Agency — photo 3"),
    image("main", "04-photo-04.jpg", "Team Headshots — Ryan James Agency — photo 4"),
    image("main", "05-photo-05.jpg", "Team Headshots — Ryan James Agency — photo 5"),
    image("main", "06-photo-06.jpg", "Team Headshots — Ryan James Agency — photo 6"),
    image("s2677824", "01-photo-01.jpg", "Team Headshots — Ryan James Agency — photo 1"),
    image("s2677824", "02-photo-02.jpg", "Team Headshots — Ryan James Agency — photo 2"),
    image("s2677824", "03-photo-03.jpg", "Team Headshots — Ryan James Agency — photo 3"),
    image("s2677824", "04-photo-04.jpg", "Team Headshots — Ryan James Agency — photo 4"),
    image("s2677824", "05-photo-05.jpg", "Team Headshots — Ryan James Agency — photo 5"),
    image("s2677824", "06-photo-06.jpg", "Team Headshots — Ryan James Agency — photo 6"),
    image("s2523254", "01-photo-01.jpg", "Team Headshots — Ryan James Agency — photo 1"),
    image("s2523254", "02-photo-02.jpg", "Team Headshots — Ryan James Agency — photo 2"),
    image("s2523254", "03-photo-03.jpg", "Team Headshots — Ryan James Agency — photo 3"),
    image("s2523254", "04-photo-04.jpg", "Team Headshots — Ryan James Agency — photo 4"),
    image("s1870496", "01-photo-01.jpg", "Team Headshots — Ryan James Agency — photo 1"),
    image("s1870496", "02-photo-02.jpg", "Team Headshots — Ryan James Agency — photo 2"),
    image("s1870496", "03-photo-03.jpg", "Team Headshots — Ryan James Agency — photo 3"),
    image("s1870496", "04-photo-04.jpg", "Team Headshots — Ryan James Agency — photo 4"),
    image("s1870496", "05-photo-05.jpg", "Team Headshots — Ryan James Agency — photo 5"),
    image("s1870496", "06-photo-06.jpg", "Team Headshots — Ryan James Agency — photo 6"),
  ],
};
