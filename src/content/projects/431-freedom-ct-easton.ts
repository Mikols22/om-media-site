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
    "Real estate photography of 431 Freedom Ct, a new-construction home with a white kitchen and bright open rooms in Easton, PA, listed by Devon LeCompte and photographed by OM Media.",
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
    "OM Media photographed 431 Freedom Ct in September 2023.",
    "The photos show a new farmhouse-style home, a white kitchen with an island and stainless appliances, a mudroom bench, a white-tiled bathroom and bright bedrooms with ceiling fans and plank floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "New farmhouse-style home with a front porch"),
    image("main", "02-photo-02.jpg", "White kitchen with an island and pendant light"),
    image("main", "03-photo-03.jpg", "White kitchen with a stainless range"),
    image("main", "04-photo-04.jpg", "Mudroom with a built-in bench and hooks"),
    image("main", "05-photo-05.jpg", "Bathroom with white subway tile and a window"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and plank floors"),
    image("main", "07-photo-07.jpg", "Bedroom with a ceiling fan and window"),
    image("main", "08-photo-08.jpg", "Side door of the home with grey siding"),
  ],
};
