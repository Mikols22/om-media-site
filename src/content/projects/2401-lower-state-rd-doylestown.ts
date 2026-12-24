import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2401-lower-state-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2401-lower-state-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2401-lower-state-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2401-lower-state-rd-doylestown",
  title: "2401 Lower State Rd, Doylestown",
  description:
    "Real estate photography of 2401 Lower State Rd, a home with a timber-frame staircase, a built-in study and a wooded lawn in Doylestown, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-13",
      source: { system: "hdphotohub", siteId: 1129966 },
    },
  ],

  address: "2401 Lower State Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2401 Lower State Rd in September 2023.",
    "The photos show a study with dark built-in cabinetry, a glass shower, a living room with French doors, a staircase with iron balusters, a rustic timber stair and loft, and a sunny lawn among trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Study with dark built-in cabinetry and a desk"),
    image("main", "02-photo-02.jpg", "Glass-enclosed shower with white tile"),
    image("main", "03-photo-03.jpg", "Living room with French doors and wood floors"),
    image("main", "04-photo-04.jpg", "White tub and shower surround"),
    image("main", "05-photo-05.jpg", "Staircase with iron balusters and wood treads"),
    image("main", "06-photo-06.jpg", "Rustic timber staircase with leather armchairs"),
    image("main", "07-photo-07.jpg", "Sunny lawn and shed among tall trees"),
    image("main", "08-photo-08.jpg", "Bedroom with a chandelier and wood floors"),
  ],
};
