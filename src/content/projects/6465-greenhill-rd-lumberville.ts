import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6465-greenhill-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6465-greenhill-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6465-greenhill-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6465-greenhill-rd-lumberville",
  title: "6465 Greenhill Rd, Lumberville",
  description:
    "Aerial photography of 6465 Greenhill Rd, open farmland lots in the rolling countryside of Lumberville, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-12",
      source: { system: "hdphotohub", siteId: 829402 },
    },
  ],

  address: "6465 Greenhill Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6465 Greenhill Rd from the air in January 2023.",
    "The photos show the lot lines marked over open fields and sweeping views across rolling Bucks County farmland.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the land with lot boundaries marked"),
    image("main", "02-photo-02.jpg", "Rolling fields and tree lines under blue sky"),
    image("main", "03-photo-03.jpg", "Golden open fields stretching to the horizon"),
    image("main", "04-photo-04.jpg", "Patchwork of farmland and wooded edges"),
    image("main", "05-photo-05.jpg", "Winding lane through open countryside"),
    image("main", "06-photo-06.jpg", "Fields bordered by homes and woodland"),
    image("main", "07-photo-07.jpg", "Panoramic aerial view of rolling farmland"),
    image("main", "08-photo-08.jpg", "Wide view across open fields under scattered clouds"),
  ],
};
