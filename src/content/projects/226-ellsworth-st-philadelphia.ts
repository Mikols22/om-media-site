import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/226-ellsworth-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/226-ellsworth-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/226-ellsworth-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "226-ellsworth-st-philadelphia",
  title: "226 Ellsworth St, Philadelphia",
  description:
    "Real estate photography of 226 Ellsworth St, a three-storey brick home with a roof deck in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-26",
      source: { system: "hdphotohub", siteId: 945175 },
    },
  ],

  address: "226 Ellsworth St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 226 Ellsworth St in April 2023.",
    "The listing shows a red-brick facade, a rooftop deck with city views, an open kitchen with a teal accent wall and bright bedrooms with hardwood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Three-storey red-brick home with front planters in Philadelphia"),
    image("main", "02-photo-02.jpg", "Side view of the brick home along a narrow street"),
    image("main", "03-photo-03.jpg", "Roof deck with seating, a patio heater and city views"),
    image("main", "04-photo-04.jpg", "Open kitchen with white cabinets, an island and teal accent wall"),
    image("main", "05-photo-05.jpg", "Bright bedroom with white curtains and teal accents"),
    image("main", "06-photo-06.jpg", "Primary bedroom with hardwood floors, a leather armchair and ceiling fan"),
    image("main", "07-photo-07.jpg", "Finished lower level with exercise equipment and a seating area"),
    image("main", "08-photo-08.jpg", "Laundry area with a stacked washer and dryer"),
  ],
};
