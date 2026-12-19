import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/760-newlins-rd-e-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/760-newlins-rd-e-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/760-newlins-rd-e-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "760-newlins-rd-e-easton",
  title: "760 Newlins Rd E, Easton",
  description:
    "760 Newlins Rd E in Easton — listing photography for Katie Werner, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-08",
      source: { system: "hdphotohub", siteId: 496637 },
    },
  ],

  address: "760 Newlins Rd E, Easton, PA",
  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katie Werner's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "760 Newlins Rd E, Easton — photo 1"),
    image("main", "02-photo-02.jpg", "760 Newlins Rd E, Easton — photo 2"),
    image("main", "03-photo-03.jpg", "760 Newlins Rd E, Easton — photo 3"),
    image("main", "04-photo-04.jpg", "760 Newlins Rd E, Easton — photo 4"),
    image("main", "05-photo-05.jpg", "760 Newlins Rd E, Easton — photo 5"),
    image("main", "06-photo-06.jpg", "760 Newlins Rd E, Easton — photo 6"),
    image("main", "07-photo-07.jpg", "760 Newlins Rd E, Easton — photo 7"),
    image("main", "08-photo-08.jpg", "760 Newlins Rd E, Easton — photo 8"),
  ],
};
