import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-the-ways-hopatcong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-the-ways-hopatcong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-the-ways-hopatcong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-the-ways-hopatcong",
  title: "5 The Ways, Hopatcong",
  description:
    "5 The Ways in Hopatcong — listing photography for Evelyn Tilney, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-07",
      source: { system: "hdphotohub", siteId: 610658 },
    },
  ],

  address: "5 The Ways, Hopatcong, NJ",
  locality: "Hopatcong, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Evelyn Tilney",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Evelyn Tilney's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5 The Ways, Hopatcong — photo 1"),
    image("main", "02-photo-02.jpg", "5 The Ways, Hopatcong — photo 2"),
    image("main", "03-photo-03.jpg", "5 The Ways, Hopatcong — photo 3"),
    image("main", "04-photo-04.jpg", "5 The Ways, Hopatcong — photo 4"),
    image("main", "05-photo-05.jpg", "5 The Ways, Hopatcong — photo 5"),
    image("main", "06-photo-06.jpg", "5 The Ways, Hopatcong — photo 6"),
    image("main", "07-photo-07.jpg", "5 The Ways, Hopatcong — photo 7"),
    image("main", "08-photo-08.jpg", "5 The Ways, Hopatcong — photo 8"),
  ],
};
