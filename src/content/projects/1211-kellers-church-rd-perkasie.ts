import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1211-kellers-church-rd-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1211-kellers-church-rd-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1211-kellers-church-rd-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1211-kellers-church-rd-perkasie",
  title: "1211 Kellers Church Rd, Perkasie",
  description:
    "Real estate photography of 1211 Kellers Church Rd, a stone home with a wood-beamed dining room and views over rolling farmland in Perkasie, PA, listed by Amy Emery and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-16",
      source: { system: "hdphotohub", siteId: 347901 },
    },
  ],

  address: "1211 Kellers Church Rd, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Perkasie listing in August 2021. The photos show a long tree-lined drive, sweeping countryside views, a dining room under a warm wood ceiling and a lower-level game room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long driveway through a tree-dotted lawn to the house"),
    image("main", "02-photo-02.jpg", "Rolling green farmland stretching to the horizon"),
    image("main", "03-photo-03.jpg", "Dining room with a wood-beamed ceiling, china cabinet and area rug"),
    image("main", "04-photo-04.jpg", "View through a wood-framed window to a patio dining set"),
    image("main", "05-photo-05.jpg", "Bedroom with a wood bed, dresser and countryside views"),
    image("main", "06-photo-06.jpg", "Game room with a pool table and air hockey table"),
    image("main", "07-photo-07.jpg", "Garden path beside the stone home looking toward the fields"),
    image("main", "08-photo-08.jpg", "Stone home on a broad lawn under a blue sky"),
  ],
};
