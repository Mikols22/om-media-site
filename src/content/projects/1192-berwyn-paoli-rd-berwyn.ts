import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1192-berwyn-paoli-rd-berwyn";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1192-berwyn-paoli-rd-berwyn/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1192-berwyn-paoli-rd-berwyn.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1192-berwyn-paoli-rd-berwyn",
  title: "1192 Berwyn Paoli Rd, Berwyn",
  description:
    "1192 Berwyn Paoli Rd in Berwyn — listing photography for Carol Ogelsby, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-09",
      source: { system: "hdphotohub", siteId: 279763 },
    },
  ],

  address: "1192 Berwyn Paoli Rd, Berwyn, PA",
  locality: "Berwyn, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Carol Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Carol Ogelsby's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1192 Berwyn Paoli Rd, Berwyn — photo 1"),
    image("main", "02-photo-02.jpg", "1192 Berwyn Paoli Rd, Berwyn — photo 2"),
    image("main", "03-photo-03.jpg", "1192 Berwyn Paoli Rd, Berwyn — photo 3"),
    image("main", "04-photo-04.jpg", "1192 Berwyn Paoli Rd, Berwyn — photo 4"),
    image("main", "05-photo-05.jpg", "1192 Berwyn Paoli Rd, Berwyn — photo 5"),
    image("main", "06-photo-06.jpg", "1192 Berwyn Paoli Rd, Berwyn — photo 6"),
    image("main", "07-photo-07.jpg", "1192 Berwyn Paoli Rd, Berwyn — photo 7"),
    image("main", "08-photo-08.jpg", "1192 Berwyn Paoli Rd, Berwyn — photo 8"),
  ],
};
