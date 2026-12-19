import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/team-portraits-huntingdon-valley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/team-portraits-huntingdon-valley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/team-portraits-huntingdon-valley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "team-portraits-huntingdon-valley",
  title: "Team Portraits — Huntingdon Valley Office",
  description:
    "Team portraits and personal-branding pictures for a Huntingdon Valley office, inside and outdoors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-26",
      source: { system: "hdphotohub", siteId: 1047989 },
    },
  ],

  locality: "Huntingdon Valley, PA",

  industries: ["headshots", "commercial"],
  services: ["Headshots", "Portrait photography"],


  intro: [
    "A day split between the office — suits, the company sign, the two partners together — and outdoors in summer clothes for the more relaxed pictures a small firm needs on social media.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team Portraits — Huntingdon Valley Office — photo 1"),
    image("main", "02-photo-02.jpg", "Team Portraits — Huntingdon Valley Office — photo 2"),
    image("main", "03-photo-03.jpg", "Team Portraits — Huntingdon Valley Office — photo 3"),
    image("main", "04-photo-04.jpg", "Team Portraits — Huntingdon Valley Office — photo 4"),
    image("main", "05-photo-05.jpg", "Team Portraits — Huntingdon Valley Office — photo 5"),
    image("main", "06-photo-06.jpg", "Team Portraits — Huntingdon Valley Office — photo 6"),
  ],
};
