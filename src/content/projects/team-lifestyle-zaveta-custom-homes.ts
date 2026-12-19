import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/team-lifestyle-zaveta-custom-homes";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/team-lifestyle-zaveta-custom-homes/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/team-lifestyle-zaveta-custom-homes.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "team-lifestyle-zaveta-custom-homes",
  title: "Team Lifestyle — Zaveta Custom Homes",
  description:
    "Relaxed lifestyle pictures of the Zaveta Custom Homes family and team, on a farm in Upper Black Eddy.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-29",
      source: { system: "hdphotohub", siteId: 757328 },
    },
    {
      id: "s408203",
      label: "October 2021",
      date: "2021-10-24",
      source: { system: "hdphotohub", siteId: 408203 },
    },
  ],

  locality: "Upper Black Eddy, PA",

  industries: ["lifestyle", "commercial"],
  services: ["Lifestyle photography", "Portrait photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Client",
    },
  ],

  intro: [
    "Two autumn sessions on the land behind one of Zaveta's projects: an antique sleigh, the hay fields and the people behind the company, photographed for the brand's story.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 1"),
    image("main", "02-photo-02.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 2"),
    image("main", "03-photo-03.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 3"),
    image("main", "04-photo-04.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 4"),
    image("main", "05-photo-05.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 5"),
    image("main", "06-photo-06.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 6"),
    image("s408203", "01-photo-01.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 1"),
    image("s408203", "02-photo-02.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 2"),
    image("s408203", "03-photo-03.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 3"),
    image("s408203", "04-photo-04.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 4"),
    image("s408203", "05-photo-05.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 5"),
    image("s408203", "06-photo-06.jpg", "Team Lifestyle — Zaveta Custom Homes — photo 6"),
  ],
};
