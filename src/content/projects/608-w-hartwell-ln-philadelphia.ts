import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/608-w-hartwell-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/608-w-hartwell-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/608-w-hartwell-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "608-w-hartwell-ln-philadelphia",
  title: "608 W Hartwell Ln, Philadelphia",
  description:
    "608 W Hartwell Ln in Philadelphia — listing photography for Kim Whetzel, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-06",
      source: { system: "hdphotohub", siteId: 606659 },
    },
  ],

  address: "608 W Hartwell Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kim Whetzel's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "608 W Hartwell Ln, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "608 W Hartwell Ln, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "608 W Hartwell Ln, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "608 W Hartwell Ln, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "608 W Hartwell Ln, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "608 W Hartwell Ln, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "608 W Hartwell Ln, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "608 W Hartwell Ln, Philadelphia — photo 8"),
  ],
};
