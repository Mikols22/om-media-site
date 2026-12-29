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
    "Real estate photography of 760 Newlins Rd E, an estate home with a circular drive, chef's kitchen, two-story arched windows and a tennis court in Easton, PA, listed by Katie Werner. Photographed by OM Media.",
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
    "OM Media photographed 760 Newlins Rd E in March 2022.",
    "The photos capture aerial views of the circular drive and grounds, a white kitchen with an island hood, a family room with a fireplace, a two-story great room with arched windows and a private tennis court.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the estate home with arched windows and a circular drive"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and grounds in the countryside"),
    image("main", "03-photo-03.jpg", "White kitchen with a large island, stainless hood and double ovens"),
    image("main", "04-photo-04.jpg", "Room with French doors to the backyard"),
    image("main", "05-photo-05.jpg", "Family room with a fireplace and built-in shelving"),
    image("main", "06-photo-06.jpg", "Bedroom with a canopy bed and pink bedding"),
    image("main", "07-photo-07.jpg", "Two-story great room with arched windows viewed from above"),
    image("main", "08-photo-08.jpg", "Aerial view of the home and its tennis court"),
  ],
};
