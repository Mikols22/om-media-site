import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/865-macclesfield-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/865-macclesfield-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/865-macclesfield-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "865-macclesfield-rd-furlong",
  title: "865 Macclesfield Rd, Furlong",
  description:
    "865 Macclesfield Rd in Furlong — listing photography for Beth Danese, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-07",
      source: { system: "hdphotohub", siteId: 284118 },
    },
  ],

  address: "865 Macclesfield Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "865 Macclesfield Rd, Furlong — photo 1"),
    image("main", "02-photo-02.jpg", "865 Macclesfield Rd, Furlong — photo 2"),
    image("main", "03-photo-03.jpg", "865 Macclesfield Rd, Furlong — photo 3"),
    image("main", "04-photo-04.jpg", "865 Macclesfield Rd, Furlong — photo 4"),
    image("main", "05-photo-05.jpg", "865 Macclesfield Rd, Furlong — photo 5"),
    image("main", "06-photo-06.jpg", "865 Macclesfield Rd, Furlong — photo 6"),
    image("main", "07-photo-07.jpg", "865 Macclesfield Rd, Furlong — photo 7"),
    image("main", "08-photo-08.jpg", "865 Macclesfield Rd, Furlong — photo 8"),
  ],
};
