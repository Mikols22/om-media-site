import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/155-buckshire-dr-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/155-buckshire-dr-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/155-buckshire-dr-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "155-buckshire-dr-holland",
  title: "155 Buckshire Dr, Holland",
  description:
    "Real estate photography of 155 Buckshire Dr, a Cape Cod home with a stone-accented porch and a large backyard in Holland, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-09",
      source: { system: "hdphotohub", siteId: 1690894 },
    },
  ],

  address: "155 Buckshire Dr, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 155 Buckshire Dr in September 2024.",
    "The photos show a Cape Cod with dormers and a stone-columned entry, a white kitchen with an island, an open dining room, comfortable bedrooms, a brick fireplace family room and a sweeping backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape Cod home with dormers and a green lawn"),
    image("main", "02-photo-02.jpg", "Covered front entry with stone columns and a black door"),
    image("main", "03-photo-03.jpg", "White kitchen with an island and breakfast seating"),
    image("main", "04-photo-04.jpg", "Wide backyard and the rear of the home"),
    image("main", "05-photo-05.jpg", "Bedroom with a wood bed and dresser"),
    image("main", "06-photo-06.jpg", "Bedroom with pink walls and a floral bedspread"),
    image("main", "07-photo-07.jpg", "Open kitchen and dining area with a wood table and pendant lights"),
    image("main", "08-photo-08.jpg", "Family room with a brick fireplace and wood floors"),
  ],
};
