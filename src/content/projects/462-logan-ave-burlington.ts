import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/462-logan-ave-burlington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/462-logan-ave-burlington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/462-logan-ave-burlington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "462-logan-ave-burlington",
  title: "462 Logan Ave, Burlington",
  description:
    "Real estate photography of 462 Logan Ave, a home with a front porch in Burlington, NJ, listed by Charlie Rushing.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2025",
      date: "2025-08-05",
      source: { system: "hdphotohub", siteId: 2424474 },
    },
  ],

  address: "462 Logan Ave, Burlington, NJ",
  locality: "Burlington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Charlie Rushing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Burlington home in August 2025.",
    "A classic porch-front house with a carpeted living room, wood kitchen and a yard backing onto a park.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home at 462 Logan Ave with a front porch"),
    image("main", "02-photo-02.jpg", "Front porch with white railings"),
    image("main", "03-photo-03.jpg", "Living room with a staircase"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets"),
    image("main", "05-photo-05.jpg", "Bath with a floral shower curtain"),
    image("main", "06-photo-06.jpg", "Attic bedroom"),
    image("main", "07-photo-07.jpg", "Backyard with a shed"),
    image("main", "08-photo-08.jpg", "Park behind the home"),
  ],
};
