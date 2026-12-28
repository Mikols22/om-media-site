import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-july-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-july-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-july-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-july-2022-2",
  title: "A Bright Boutique Showroom — Philadelphia",
  description:
    "Interior photography of a white boutique showroom with display walls and a marble reception desk in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-01",
      source: { system: "hdphotohub", siteId: 628463 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia showroom in July 2022.",
    "The photos show a storefront entrance, white display walls, light wood floors, crystal lighting, open shelving with plants and a reception area with a marble-front desk.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Storefront entrance on a city street"),
    image("main", "02-photo-02.jpg", "Showroom with white display walls and crystal chandelier"),
    image("main", "03-photo-03.jpg", "Display tables and white wall shelving"),
    image("main", "04-photo-04.jpg", "Open shelving with plants and products"),
    image("main", "05-photo-05.jpg", "Small display nook with a gold sconce"),
    image("main", "06-photo-06.jpg", "Reception desk with a marble front and wall TV"),
    image("main", "07-photo-07.jpg", "Doorway beside a potted plant"),
    image("main", "08-photo-08.jpg", "Reception area with a customer walking through"),
  ],
};
