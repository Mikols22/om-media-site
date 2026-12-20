import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/126-short-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/126-short-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/126-short-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "126-short-rd-doylestown",
  title: "126 Short Rd, Doylestown",
  description:
    "Real estate photography of 126 Short Rd, a colonial with a deck and wooded yard in Doylestown, PA, listed by Brandon Hill.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-01",
      source: { system: "hdphotohub", siteId: 2493583 },
    },
  ],

  address: "126 Short Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Brandon Hill",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown home in September 2025.",
    "A stone-front colonial with a chandelier-lit dining room, bright living room, finished lower level and a large deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front colonial at 126 Short Rd"),
    image("main", "02-photo-02.jpg", "Rear of the home with a deck"),
    image("main", "03-photo-03.jpg", "Dining room with a chandelier"),
    image("main", "04-photo-04.jpg", "Living room with hardwood floors"),
    image("main", "05-photo-05.jpg", "Bath with a white vanity"),
    image("main", "06-photo-06.jpg", "Finished lower-level family room"),
    image("main", "07-photo-07.jpg", "Home seen from the backyard"),
    image("main", "08-photo-08.jpg", "Deck with dining set and grill"),
  ],
};
