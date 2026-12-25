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
    "Team portraits and personal-branding photography for a Huntingdon Valley, PA office, shot by OM Media both in the office and outdoors.",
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
    "OM Media photographed these team portraits in Huntingdon Valley in July 2023.",
    "The set mixes polished suit-and-tie portraits in front of the company sign with relaxed outdoor shots among the trees and a bright individual headshot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two team members in suits standing in front of the company sign"),
    image("main", "02-photo-02.jpg", "Team member in a suit posing beside the office sign"),
    image("main", "03-photo-03.jpg", "Smiling man in a navy polo shirt photographed outdoors"),
    image("main", "04-photo-04.jpg", "Two men in polo shirts posing together outdoors"),
    image("main", "05-photo-05.jpg", "Man seated on a stone ledge among greenery"),
    image("main", "06-photo-06.jpg", "Headshot of a smiling woman with dark glasses on a light background"),
  ],
};
