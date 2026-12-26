import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/443-freedom-ct-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/443-freedom-ct-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/443-freedom-ct-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "443-freedom-ct-easton",
  title: "443 Freedom Ct, Easton",
  description:
    "Real estate photography of 443 Freedom Ct, a new-construction home in Easton, PA, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-21",
      source: { system: "hdphotohub", siteId: 869345 },
    },
  ],

  address: "443 Freedom Ct, Easton, PA",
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
    "OM Media photographed 443 Freedom Ct in February 2023.",
    "The listing shows a newly built home, an open living room with a fireplace and lantern chandelier, a white kitchen with a quartz island, a mudroom bench and crisp white baths.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "New-construction home with a two-car garage in Easton"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and lantern chandelier"),
    image("main", "03-photo-03.jpg", "Open living and dining area with wood-look floors"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless-steel appliances"),
    image("main", "05-photo-05.jpg", "Kitchen island with pendant lights"),
    image("main", "06-photo-06.jpg", "Mudroom with a built-in bench and cubbies"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and oval mirror"),
    image("main", "08-photo-08.jpg", "White subway-tiled tub and shower"),
  ],
};
