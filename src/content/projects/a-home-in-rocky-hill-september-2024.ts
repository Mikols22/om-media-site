import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-rocky-hill-september-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-rocky-hill-september-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-rocky-hill-september-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-rocky-hill-september-2024",
  title: "A Refreshed Colonial with a Garden Patio — Rocky Hill",
  description:
    "Real estate photography of a refreshed gray colonial with a stone patio and garden in Rocky Hill, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-23",
      source: { system: "hdphotohub", siteId: 1738212 },
    },
  ],

  locality: "Rocky Hill, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Rocky Hill home in September 2024, from the ground and the air.",
    "The photos show a gray colonial with a fenced backyard, a stone patio with umbrella seating, a renovated kitchen with blue cabinets and open shelving, and bright rooms with wood floors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Rear of a gray colonial with a stone patio and red umbrella"),
    image("main", "02-photo-02.jpg", "Aerial view of the patio, garden and roof"),
    image("main", "03-photo-03.jpg", "Front of the gray colonial on a residential street"),
    image("main", "04-photo-04.jpg", "Backyard patio with seating beside the house"),
    image("main", "05-photo-05.jpg", "Fenced backyard with a lawn and patio set"),
    image("main", "06-photo-06.jpg", "Kitchen with blue cabinets, open shelving and a glass back door"),
    image("main", "07-photo-07.jpg", "Bright room with wood floors and recessed lighting"),
    image("main", "08-photo-08.jpg", "Kitchen with blue cabinets, a stainless refrigerator and laundry nook"),
  ],
};
