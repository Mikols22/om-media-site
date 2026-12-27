import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3021-bainbridge-dr-lansdale";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3021-bainbridge-dr-lansdale/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3021-bainbridge-dr-lansdale.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3021-bainbridge-dr-lansdale",
  title: "3021 Bainbridge Dr, Lansdale",
  description:
    "Real estate photography of 3021 Bainbridge Dr, a stone-front home with an open kitchen and fireplace in Lansdale, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-02",
      source: { system: "hdphotohub", siteId: 771976 },
    },
  ],

  address: "3021 Bainbridge Dr, Lansdale, PA",
  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3021 Bainbridge Dr in November 2022.",
    "The photos show a stone-front home, an open kitchen and dining area, a family room with a fireplace and a deep backyard bordered by autumn trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front home with a driveway and lawn"),
    image("main", "02-photo-02.jpg", "Kitchen with dark cabinets opening to the dining area"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace and arched opening"),
    image("main", "04-photo-04.jpg", "Backyard lawn bordered by autumn trees"),
    image("main", "05-photo-05.jpg", "White tiled shower"),
    image("main", "06-photo-06.jpg", "Living room with sofas and a rug"),
    image("main", "07-photo-07.jpg", "Bathroom with a tub and shower curtain"),
    image("main", "08-photo-08.jpg", "Rear of the home and fenced yard"),
  ],
};
