import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-august-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-august-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-august-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-august-2022",
  title: "A Bright Family Townhome — Doylestown",
  description:
    "Real estate photography of a family townhome with an open kitchen and brick patio in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-18",
      source: { system: "hdphotohub", siteId: 743593 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown, PA home in August 2022.",
    "The photos show bright bedrooms with ceiling fans, a family room with a sectional, a kitchen with pendant lights and a fenced brick patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bedroom with a ceiling fan and dresser"),
    image("main", "02-photo-02.jpg", "Bedroom with a dark wood bed and window"),
    image("main", "03-photo-03.jpg", "Family room with a sectional and staircase"),
    image("main", "04-photo-04.jpg", "Bedroom with plaid bedding and a large window"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and pendant lights"),
    image("main", "06-photo-06.jpg", "Powder room with mint-green walls and pedestal sink"),
    image("main", "07-photo-07.jpg", "Fenced brick patio with an umbrella"),
    image("main", "08-photo-08.jpg", "Front of the townhome with landscaping"),
  ],
};
