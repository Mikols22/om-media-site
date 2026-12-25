import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/408-henley-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/408-henley-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/408-henley-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "408-henley-ct-doylestown",
  title: "408 Henley Ct, Doylestown",
  description:
    "Real estate photography of 408 Henley Ct, a townhome with a fireplace, open dining area and private fenced patio in Doylestown, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-28",
      source: { system: "hdphotohub", siteId: 1020460 },
    },
  ],

  address: "408 Henley Ct, Doylestown, PA",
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
    "OM Media photographed this Doylestown listing in June 2023.",
    "The photos show a two-car garage beneath shade trees, a wood-mantel fireplace, a kitchen with stainless appliances, a bright dining area and a home office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with two-car garage and shade tree"),
    image("main", "02-photo-02.jpg", "Rear of the townhome with fenced yard"),
    image("main", "03-photo-03.jpg", "Living room with wood-mantel fireplace"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "05-photo-05.jpg", "Open dining and living area with chandelier"),
    image("main", "06-photo-06.jpg", "Dining room with china cabinet and table"),
    image("main", "07-photo-07.jpg", "Home office with desk and ceiling fan"),
    image("main", "08-photo-08.jpg", "Bathroom with glass shower and vanity"),
  ],
};
