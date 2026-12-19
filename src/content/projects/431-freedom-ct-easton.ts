import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/431-freedom-ct-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/431-freedom-ct-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/431-freedom-ct-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "431-freedom-ct-easton",
  title: "431 Freedom Ct, Easton",
  description:
    "431 Freedom Ct in Easton — listing photography for Devon LeCompte, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-21",
      source: { system: "hdphotohub", siteId: 1149965 },
    },
  ],

  address: "431 Freedom Ct, Easton, PA",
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
    "Photographed for Devon LeCompte's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "431 Freedom Ct, Easton — photo 1"),
    image("main", "02-photo-02.jpg", "431 Freedom Ct, Easton — photo 2"),
    image("main", "03-photo-03.jpg", "431 Freedom Ct, Easton — photo 3"),
    image("main", "04-photo-04.jpg", "431 Freedom Ct, Easton — photo 4"),
    image("main", "05-photo-05.jpg", "431 Freedom Ct, Easton — photo 5"),
    image("main", "06-photo-06.jpg", "431 Freedom Ct, Easton — photo 6"),
    image("main", "07-photo-07.jpg", "431 Freedom Ct, Easton — photo 7"),
    image("main", "08-photo-08.jpg", "431 Freedom Ct, Easton — photo 8"),
  ],
};
