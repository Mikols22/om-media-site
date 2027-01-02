import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6-broad-street-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6-broad-street-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6-broad-street-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6-broad-street-stockton",
  title: "6 Broad Street, Stockton",
  description:
    "Real estate photography of 6 Broad Street, a yellow colonial with green shutters, a cherry-cabinet kitchen and garden shed in Stockton, NJ, listed by Beth Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-04",
      source: { system: "hdphotohub", siteId: 205201 },
    },
  ],

  address: "6 Broad Street, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6 Broad Street for Beth Danese in February 2021.",
    "The photos show a classic yellow colonial facade, a kitchen with cherry cabinets and a green island, and a backyard with a shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Yellow colonial with green shutters in the snow"),
    image("main", "02-photo-02.jpg", "Street view of the yellow home"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets, green island and stainless refrigerator"),
    image("main", "04-photo-04.jpg", "Living room with an armoire and comfortable seating"),
    image("main", "05-photo-05.jpg", "Bedroom with warm walls and a desk"),
    image("main", "06-photo-06.jpg", "Side entry with white door and greenery"),
    image("main", "07-photo-07.jpg", "Backyard garden shed in the snow"),
    image("main", "08-photo-08.jpg", "Rear of the home with a porch and fence"),
  ],
};
