import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15-henley-dr-glen-mills";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15-henley-dr-glen-mills/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15-henley-dr-glen-mills.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15-henley-dr-glen-mills",
  title: "15 Henley Dr, Glen Mills",
  description:
    "Real estate photography of 15 Henley Dr, a townhome with a garage and rear deck in Glen Mills, PA, listed by Jason Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-22",
      source: { system: "hdphotohub", siteId: 628409 },
    },
  ],

  address: "15 Henley Dr, Glen Mills, PA",
  locality: "Glen Mills, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 15 Henley Dr in June 2022.",
    "The photos show a stone-and-siding townhome, warm rooms with hardwood floors, a kitchen with granite counters and stainless appliances, bright bathrooms and a white-railed deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with a garage beside a red-leaf tree"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a chandelier"),
    image("main", "03-photo-03.jpg", "Open kitchen and dining area with a staircase"),
    image("main", "04-photo-04.jpg", "Kitchen with granite counters and stainless appliances"),
    image("main", "05-photo-05.jpg", "Bathroom with a double vanity and glass shower"),
    image("main", "06-photo-06.jpg", "Bedroom with a window and closet doors"),
    image("main", "07-photo-07.jpg", "Powder room with a white vanity"),
    image("main", "08-photo-08.jpg", "Deck with white railings and trees beyond"),
  ],
};
