import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/225-rose-ln-haverford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/225-rose-ln-haverford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/225-rose-ln-haverford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "225-rose-ln-haverford",
  title: "225 Rose Ln, Haverford",
  description:
    "225 Rose Ln in Haverford — listing photography for Cary Simons, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-13",
      source: { system: "hdphotohub", siteId: 525453 },
    },
  ],

  address: "225 Rose Ln, Haverford, PA",
  locality: "Haverford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "225 Rose Ln, Haverford — photo 1"),
    image("main", "02-photo-02.jpg", "225 Rose Ln, Haverford — photo 2"),
    image("main", "03-photo-03.jpg", "225 Rose Ln, Haverford — photo 3"),
    image("main", "04-photo-04.jpg", "225 Rose Ln, Haverford — photo 4"),
    image("main", "05-photo-05.jpg", "225 Rose Ln, Haverford — photo 5"),
    image("main", "06-photo-06.jpg", "225 Rose Ln, Haverford — photo 6"),
    image("main", "07-photo-07.jpg", "225 Rose Ln, Haverford — photo 7"),
    image("main", "08-photo-08.jpg", "225 Rose Ln, Haverford — photo 8"),
  ],
};
