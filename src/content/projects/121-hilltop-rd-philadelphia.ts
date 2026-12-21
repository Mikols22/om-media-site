import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/121-hilltop-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/121-hilltop-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/121-hilltop-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "121-hilltop-rd-philadelphia",
  title: "121 Hilltop Rd, Philadelphia",
  description:
    "Real estate photography of 121 Hilltop Rd, a cottage-style home with a sunroom, a brick patio and spring gardens in Philadelphia, PA, listed by Kim Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-14",
      source: { system: "hdphotohub", siteId: 2136972 },
    },
  ],

  address: "121 Hilltop Rd, Philadelphia, PA",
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
    "OM Media photographed 121 Hilltop Rd in Philadelphia in April 2025.",
    "The photos show a garden-lined front walk, a teal door with a picket gate, a sunroom with skylights, a dining room with a china cabinet, a built-in library wall and a brick patio among flowering trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cottage-style home framed by spring trees and a stone walk"),
    image("main", "02-photo-02.jpg", "Teal front door beside a picket gate and daffodils"),
    image("main", "03-photo-03.jpg", "Sunroom with skylights, a blue sofa and Persian rug"),
    image("main", "04-photo-04.jpg", "Dining room with a wood table and china cabinet"),
    image("main", "05-photo-05.jpg", "Living room with built-in bookshelves and a leather chair"),
    image("main", "06-photo-06.jpg", "Family room with a vaulted ceiling and French doors"),
    image("main", "07-photo-07.jpg", "Brick patio with garden furniture"),
    image("main", "08-photo-08.jpg", "Garden path beneath blossoming trees"),
  ],
};
