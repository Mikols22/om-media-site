import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/32-bittersweet-drive-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/32-bittersweet-drive-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/32-bittersweet-drive-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "32-bittersweet-drive-doylestown",
  title: "32 Bittersweet Drive, Doylestown",
  description:
    "Real estate photography of 32 Bittersweet Drive, a brick-front colonial with a sunroom kitchen, screened porch and spa bath in Doylestown, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-06",
      source: { system: "hdphotohub", siteId: 1000485 },
    },
  ],

  address: "32 Bittersweet Drive, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in June 2023.",
    "The photos show a brick colonial, a two-level screened porch, a formal dining room, a bright breakfast area and white kitchen, a wood-panelled office and a bath with a corner tub and tiled shower.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial with landscaped lawn"),
    image("main", "02-photo-02.jpg", "Rear of the home with two-level porch"),
    image("main", "03-photo-03.jpg", "Dining room with chandelier and hardwood floors"),
    image("main", "04-photo-04.jpg", "Breakfast area with bay windows"),
    image("main", "05-photo-05.jpg", "Kitchen with white cabinets and granite island"),
    image("main", "06-photo-06.jpg", "Home office with built-in wood desk"),
    image("main", "07-photo-07.jpg", "Bedroom with ceiling fan and blue bedding"),
    image("main", "08-photo-08.jpg", "Bathroom with corner tub and tiled shower"),
  ],
};
