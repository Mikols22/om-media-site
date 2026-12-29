import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1401-carol-rd-meadowbrook";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1401-carol-rd-meadowbrook/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1401-carol-rd-meadowbrook.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1401-carol-rd-meadowbrook",
  title: "1401 Carol Rd, Meadowbrook",
  description:
    "Real estate photography of 1401 Carol Rd, a renovated brick split-level with a chef's kitchen, spa-style bath and terraced patio in Meadowbrook, PA, listed by Nina Furia. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-08",
      source: { system: "hdphotohub", siteId: 529022 },
    },
  ],

  address: "1401 Carol Rd, Meadowbrook, PA",
  locality: "Meadowbrook, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1401 Carol Rd in April 2022.",
    "The photos show a white kitchen with a professional range and stone backsplash, a breakfast area with a crystal chandelier, a marble shower bath and a private stone-walled patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick split-level home with a two-car garage and green lawn"),
    image("main", "02-photo-02.jpg", "Front entry with a wreath and outdoor seating"),
    image("main", "03-photo-03.jpg", "White kitchen with an island and a breakfast area with a chandelier"),
    image("main", "04-photo-04.jpg", "Professional range with a stainless hood and stone backsplash"),
    image("main", "05-photo-05.jpg", "Bedroom with plaid bedding and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bathroom with a marble shower and double vanity"),
    image("main", "07-photo-07.jpg", "Hallway console with an arched mirror"),
    image("main", "08-photo-08.jpg", "Terraced stone patio with wicker seating along a fence"),
  ],
};
