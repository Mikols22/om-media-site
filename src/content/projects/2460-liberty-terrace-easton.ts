import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2460-liberty-terrace-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2460-liberty-terrace-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2460-liberty-terrace-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2460-liberty-terrace-easton",
  title: "2460 Liberty Terrace, Easton",
  description:
    "Real estate photography of 2460 Liberty Terrace, a new-construction home with a fireplace and an open kitchen near downtown Easton, PA, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-12",
      source: { system: "hdphotohub", siteId: 421514 },
    },
  ],

  address: "2460 Liberty Terrace, Easton, PA",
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
    "OM Media photographed 2460 Liberty Terrace for Devon LeCompte in November 2021. The listing shows a new home with wood-look floors, a white kitchen island and a gas fireplace, alongside views of downtown Easton and its historic State Theatre.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "View over Easton's rooftops and church steeple in autumn"),
    image("main", "02-photo-02.jpg", "Downtown Easton street with the historic State Theatre"),
    image("main", "03-photo-03.jpg", "Front door open to the street"),
    image("main", "04-photo-04.jpg", "Gas fireplace with a white mantel"),
    image("main", "05-photo-05.jpg", "White kitchen with an island and pendants open to the living room"),
    image("main", "06-photo-06.jpg", "Unfinished basement ready to be finished"),
    image("main", "07-photo-07.jpg", "Walk-in closet with shelving"),
    image("main", "08-photo-08.jpg", "Rear of the grey home and backyard lawn"),
  ],
};
