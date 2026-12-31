import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1546-makefield-rd-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1546-makefield-rd-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1546-makefield-rd-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1546-makefield-rd-yardley",
  title: "1546 Makefield Rd, Yardley",
  description:
    "Real estate photography of 1546 Makefield Rd, a brick home with an in-ground pool and cherry kitchen in Yardley, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-17",
      source: { system: "hdphotohub", siteId: 374122 },
    },
  ],

  address: "1546 Makefield Rd, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Yardley listing in September 2021. Highlights include a sparkling in-ground pool, a cherry-wood kitchen with granite counters, a sunny dining area and a broad green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick home with a paved driveway, lawn and mature trees"),
    image("main", "02-photo-02.jpg", "In-ground swimming pool surrounded by a patio and greenery"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets, granite countertops and a pendant light"),
    image("main", "04-photo-04.jpg", "Dining area with a wood table, chandelier and garden views"),
    image("main", "05-photo-05.jpg", "Primary bedroom with hardwood floors and a patterned area rug"),
    image("main", "06-photo-06.jpg", "Kitchen with cherry cabinetry, granite counters and stainless appliances"),
    image("main", "07-photo-07.jpg", "Bathroom with a white shower curtain, vanity and window"),
    image("main", "08-photo-08.jpg", "Wide back lawn with a tree and the brick home beyond"),
  ],
};
