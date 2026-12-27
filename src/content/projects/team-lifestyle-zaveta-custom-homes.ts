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
    "Lifestyle photography of the Zaveta Custom Homes family and team on a farm in Upper Black Eddy, PA, photographed by OM Media.",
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
    "OM Media photographed the Zaveta Custom Homes team in October 2021 and October 2022.",
    "The relaxed portraits are set around stone barn walls, Dutch stable doors, an antique carriage, large old trees and a golden meadow.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Family portrait beneath a large tree"),
    image("main", "02-photo-02.jpg", "Family smiling over a wooden Dutch stable door"),
    image("main", "03-photo-03.jpg", "Family standing in front of a stone wall"),
    image("main", "04-photo-04.jpg", "Couple holding a toddler in front of a barn"),
    image("main", "05-photo-05.jpg", "Family leaning over a stable door"),
    image("main", "06-photo-06.jpg", "Child standing beneath a large tree"),
    image("s408203", "01-photo-01.jpg", "Family seated in an antique carriage beside a stone barn"),
    image("s408203", "02-photo-02.jpg", "Family together at a wooden stable door"),
    image("s408203", "03-photo-03.jpg", "Couple holding a child in a golden meadow"),
    image("s408203", "04-photo-04.jpg", "Family beside a large tree trunk"),
    image("s408203", "05-photo-05.jpg", "Couple standing in the meadow by a tree"),
    image("s408203", "06-photo-06.jpg", "Smiling toddler held close by a family member"),
  ],
};
