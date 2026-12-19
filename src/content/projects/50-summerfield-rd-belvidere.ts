import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-summerfield-rd-belvidere";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-summerfield-rd-belvidere/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-summerfield-rd-belvidere.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-summerfield-rd-belvidere",
  title: "50 Summerfield Rd, Belvidere",
  description:
    "50 Summerfield Rd in Belvidere — listing photography for Devon LeCompte, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-15",
      source: { system: "hdphotohub", siteId: 533900 },
    },
  ],

  address: "50 Summerfield Rd, Belvidere, NJ",
  locality: "Belvidere, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Devon LeCompte's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "50 Summerfield Rd, Belvidere — photo 1"),
    image("main", "02-photo-02.jpg", "50 Summerfield Rd, Belvidere — photo 2"),
    image("main", "03-photo-03.jpg", "50 Summerfield Rd, Belvidere — photo 3"),
    image("main", "04-photo-04.jpg", "50 Summerfield Rd, Belvidere — photo 4"),
    image("main", "05-photo-05.jpg", "50 Summerfield Rd, Belvidere — photo 5"),
    image("main", "06-photo-06.jpg", "50 Summerfield Rd, Belvidere — photo 6"),
    image("main", "07-photo-07.jpg", "50 Summerfield Rd, Belvidere — photo 7"),
    image("main", "08-photo-08.jpg", "50 Summerfield Rd, Belvidere — photo 8"),
  ],
};
