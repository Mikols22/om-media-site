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
      id: "crm-2026-05",
      label: "May 2026",
      date: "2026-05-26",
      source: { system: "crm", projectId: "cmphacq910001l804ijzxebi1" },
    },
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
    image("crm-2026-05", "01-photo-01.jpg", "Team Portraits — Zaveta Custom Homes — photo 1"),
    image("crm-2026-05", "02-photo-02.jpg", "Team Portraits — Zaveta Custom Homes — photo 2"),
    image("crm-2026-05", "03-photo-03.jpg", "Team Portraits — Zaveta Custom Homes — photo 3"),
    image("crm-2026-05", "04-photo-04.jpg", "Team Portraits — Zaveta Custom Homes — photo 4"),
    image("crm-2026-05", "05-photo-05.jpg", "Team Portraits — Zaveta Custom Homes — photo 5"),
    image("crm-2026-05", "06-photo-06.jpg", "Team Portraits — Zaveta Custom Homes — photo 6"),
    image("crm-2026-05", "07-photo-07.jpg", "Team Portraits — Zaveta Custom Homes — photo 7"),
    image("crm-2026-05", "08-photo-08.jpg", "Team Portraits — Zaveta Custom Homes — photo 8"),
    image("crm-2026-05", "09-photo-09.jpg", "Team Portraits — Zaveta Custom Homes — photo 9"),
    image("crm-2026-05", "10-photo-10.jpg", "Team Portraits — Zaveta Custom Homes — photo 10"),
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
