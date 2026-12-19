import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/model-home-west-chester-ryan-homes";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/model-home-west-chester-ryan-homes/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/model-home-west-chester-ryan-homes.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "model-home-west-chester-ryan-homes",
  title: "A Model Home — West Chester",
  description:
    "A finished home in West Chester for Ryan Homes — styled dining room, staircase and bedrooms.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-02",
      source: { system: "hdphotohub", siteId: 308099 },
    },
  ],

  locality: "West Chester, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Photographed for the builder's sales team: the rooms dressed and ready for buyers.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Model Home — West Chester — photo 1"),
    image("main", "02-photo-02.jpg", "A Model Home — West Chester — photo 2"),
    image("main", "03-photo-03.jpg", "A Model Home — West Chester — photo 3"),
    image("main", "04-photo-04.jpg", "A Model Home — West Chester — photo 4"),
    image("main", "05-photo-05.jpg", "A Model Home — West Chester — photo 5"),
    image("main", "06-photo-06.jpg", "A Model Home — West Chester — photo 6"),
    image("main", "07-photo-07.jpg", "A Model Home — West Chester — photo 7"),
    image("main", "08-photo-08.jpg", "A Model Home — West Chester — photo 8"),
  ],
};
