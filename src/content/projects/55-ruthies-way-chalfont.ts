import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/55-ruthies-way-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/55-ruthies-way-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/55-ruthies-way-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "55-ruthies-way-chalfont",
  title: "55 Ruthies Way, Chalfont",
  description:
    "55 Ruthies Way in Chalfont — listing photography for Robyn O'Hara, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-18",
      source: { system: "hdphotohub", siteId: 299406 },
    },
  ],

  address: "55 Ruthies Way, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Robyn O'Hara's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "55 Ruthies Way, Chalfont — photo 1"),
    image("main", "02-photo-02.jpg", "55 Ruthies Way, Chalfont — photo 2"),
    image("main", "03-photo-03.jpg", "55 Ruthies Way, Chalfont — photo 3"),
    image("main", "04-photo-04.jpg", "55 Ruthies Way, Chalfont — photo 4"),
    image("main", "05-photo-05.jpg", "55 Ruthies Way, Chalfont — photo 5"),
    image("main", "06-photo-06.jpg", "55 Ruthies Way, Chalfont — photo 6"),
    image("main", "07-photo-07.jpg", "55 Ruthies Way, Chalfont — photo 7"),
    image("main", "08-photo-08.jpg", "55 Ruthies Way, Chalfont — photo 8"),
  ],
};
