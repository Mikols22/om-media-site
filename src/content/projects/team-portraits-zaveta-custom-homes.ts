import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/team-portraits-zaveta-custom-homes";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/team-portraits-zaveta-custom-homes/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/team-portraits-zaveta-custom-homes.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "team-portraits-zaveta-custom-homes",
  title: "Team Portraits — Zaveta Custom Homes",
  description:
    "Outdoor portraits of the Zaveta Custom Homes team, shot against one of their own houses.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-10-03",
      source: { system: "hdphotohub", siteId: 2579672 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots", "commercial"],
  services: ["Headshots", "Team photography"],

  credits: [
    {
      name: "Travis Hutchison",
      role: "Builder",
      company: "Zaveta Custom Homes",
    },
  ],

  intro: [
    "A custom builder's team photos should look like they were taken at work, not in a studio, so these were shot outside one of Zaveta's finished houses with its stonework and glass softly out of focus behind each person. The setting does the branding without a logo in the frame.",
    "Everyone is lit and framed the same way so the portraits line up on a team page, with the office staff in jackets and the field team in company shirts — the people a client meets in the sales office and the people they meet on site.",
  ],

  images: [
    image("main", "01-portrait-1.jpg", "Portrait in front of a stone house and glass conservatory"),
    image("main", "02-portrait-1-full.jpg", "Full-length portrait in the garden"),
    image("main", "03-portrait-2.jpg", "Portrait in a company shirt"),
    image("main", "04-portrait-3.jpg", "Portrait in a company shirt"),
    image("main", "05-portrait-4.jpg", "Portrait in a jacket and glasses"),
    image("main", "06-portrait-5.jpg", "Portrait in a company shirt"),
    image("main", "07-portrait-6.jpg", "Portrait in front of the house"),
    image("main", "08-portrait-7.jpg", "Portrait in a company shirt"),
    image("main", "09-portrait-8.jpg", "Portrait in a navy vest"),
    image("main", "10-portrait-9.jpg", "Portrait in a company shirt"),
  ],
};
