import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/770-newlins-rd-e-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/770-newlins-rd-e-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/770-newlins-rd-e-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "770-newlins-rd-e-easton",
  title: "770 Newlins Rd E, Easton",
  description:
    "770 Newlins Rd E in Easton — listing photography for Devon LeCompte, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-04",
      source: { system: "hdphotohub", siteId: 508398 },
    },
  ],

  address: "770 Newlins Rd E, Easton, PA",
  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Devon LeCompte's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "770 Newlins Rd E, Easton — photo 1"),
    image("main", "02-photo-02.jpg", "770 Newlins Rd E, Easton — photo 2"),
    image("main", "03-photo-03.jpg", "770 Newlins Rd E, Easton — photo 3"),
    image("main", "04-photo-04.jpg", "770 Newlins Rd E, Easton — photo 4"),
    image("main", "05-photo-05.jpg", "770 Newlins Rd E, Easton — photo 5"),
    image("main", "06-photo-06.jpg", "770 Newlins Rd E, Easton — photo 6"),
    image("main", "07-photo-07.jpg", "770 Newlins Rd E, Easton — photo 7"),
    image("main", "08-photo-08.jpg", "770 Newlins Rd E, Easton — photo 8"),
  ],
};
