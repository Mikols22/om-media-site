import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/57-sunrise-ct-feasterville-trevose";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/57-sunrise-ct-feasterville-trevose/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/57-sunrise-ct-feasterville-trevose.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "57-sunrise-ct-feasterville-trevose",
  title: "57 Sunrise Ct, Feasterville-Trevose",
  description:
    "Real estate photography of 57 Sunrise Ct, a colonial with a backyard deck on a cul-de-sac in Feasterville-Trevose, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 648071 },
    },
  ],

  address: "57 Sunrise Ct, Feasterville-Trevose, PA",
  locality: "Feasterville-Trevose, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 57 Sunrise Ct in July 2022.",
    "The photos show a two-story home on a quiet court, an open living area with an orange sectional, a white kitchen, a teal-walled bedroom and a deck overlooking the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home at the end of a quiet court"),
    image("main", "02-photo-02.jpg", "White bathroom with an orchid on the vanity"),
    image("main", "03-photo-03.jpg", "Living room with an orange sectional and kitchen beyond"),
    image("main", "04-photo-04.jpg", "Bedroom with a teal accent wall and sleigh bed"),
    image("main", "05-photo-05.jpg", "Rear deck and backyard"),
    image("main", "06-photo-06.jpg", "Open living room and kitchen with hardwood floors"),
    image("main", "07-photo-07.jpg", "Bedroom with a teal wall and ceiling fan"),
    image("main", "08-photo-08.jpg", "Side of the home and lawn"),
  ],
};
