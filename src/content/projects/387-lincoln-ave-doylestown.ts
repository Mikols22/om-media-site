import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/387-lincoln-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/387-lincoln-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/387-lincoln-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "387-lincoln-ave-doylestown",
  title: "387 Lincoln Ave, Doylestown",
  description:
    "Real estate photography of 387 Lincoln Ave, a cedar-shingle home with a covered porch and wooded grounds in Doylestown, PA, listed by Amy Emery and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-24",
      source: { system: "hdphotohub", siteId: 1458199 },
    },
  ],

  address: "387 Lincoln Ave, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amy Emery",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 387 Lincoln Ave in May 2024.",
    "The photos show a shingled home with a white front porch, warm wood floors and beamed ceilings, a brick fireplace with built-in shelves and a deep green lot seen from the air.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cedar-shingle home with a white covered porch and flowering shrubs"),
    image("main", "02-photo-02.jpg", "Aerial view of the home surrounded by mature trees"),
    image("main", "03-photo-03.jpg", "Kitchen with wood beams, plank floors and a wood island"),
    image("main", "04-photo-04.jpg", "Sunny room with hardwood floors and wood-trimmed windows"),
    image("main", "05-photo-05.jpg", "Brick fireplace flanked by built-in shelves"),
    image("main", "06-photo-06.jpg", "Wood staircase with turned balusters"),
    image("main", "07-photo-07.jpg", "Green lawn edged by tall trees"),
    image("main", "08-photo-08.jpg", "Aerial view of the home nestled among gardens and woods"),
  ],
};
