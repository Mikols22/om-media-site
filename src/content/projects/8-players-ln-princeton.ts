import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-players-ln-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-players-ln-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-players-ln-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-players-ln-princeton",
  title: "8 Players Ln, Princeton",
  description:
    "Real estate photography of 8 Players Ln, a brick estate with a lagoon-style pool, cherry kitchen and carriage-house garage in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-22",
      source: { system: "hdphotohub", siteId: 967800 },
    },
  ],

  address: "8 Players Ln, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Princeton listing in May 2023.",
    "The photos show a gated drive to a red-brick manor, a formal dining room, a rich cherry-wood kitchen, a freeform pool with stone surrounds, a marble bath and a multi-bay garage wing.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick manor at the end of a gated drive"),
    image("main", "02-photo-02.jpg", "Formal dining room with chandelier and rug"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets and island"),
    image("main", "04-photo-04.jpg", "Freeform pool with stone surround and gardens"),
    image("main", "05-photo-05.jpg", "Bathroom with marble shower and arched mirror"),
    image("main", "06-photo-06.jpg", "Laundry room with front-load washer and dryer"),
    image("main", "07-photo-07.jpg", "Arched doorway into a breakfast room"),
    image("main", "08-photo-08.jpg", "Brick garage wing with dormers and multiple bays"),
  ],
};
