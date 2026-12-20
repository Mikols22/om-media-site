import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-margate";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-margate/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-margate.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shore-house-margate",
  title: "A Shore House — Margate",
  description:
    "Interior and architectural photography of a modern shore house in Margate City, NJ — floating stairs, a white marble kitchen and layered balconies.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-18",
      source: { system: "hdphotohub", siteId: 2465863 },
    },
    {
      id: "s2488286",
      label: "August 2025",
      date: "2025-08-25",
      source: { system: "hdphotohub", siteId: 2488286 },
    },
    {
      id: "s2488300",
      label: "August 2025",
      date: "2025-08-25",
      source: { system: "hdphotohub", siteId: 2488300 },
    },
  ],

  locality: "Margate City, NJ",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Leeds Builders",
      role: "Builder",
    },
    {
      name: "Outside Interiors",
      role: "Interior Designer",
    },
    {
      name: "Euro Line Designs",
      role: "Finishes",
    },
  ],

  intro: [
    "OM Media photographed this Margate home in August and September 2025.",
    "A three-storey shore house with floating stairs, a marble kitchen, a fireplace living room and bedrooms with statement walls.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Three-storey shore house in Margate"),
    image("main", "02-photo-02.jpg", "Floating staircase with glass rail"),
    image("main", "03-photo-03.jpg", "Stair landing with a glass rail"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and TV"),
    image("main", "05-photo-05.jpg", "Pineapple on a marble counter"),
    image("main", "06-photo-06.jpg", "White kitchen with a large island"),
    image("main", "07-photo-07.jpg", "Dining area with modern chairs"),
    image("main", "08-photo-08.jpg", "Bedroom with a floral accent wall"),
    image("s2488286", "01-photo-01.jpg", "Front of the Margate shore house"),
    image("s2488286", "02-photo-02.jpg", "Patterned tile detail"),
    image("s2488286", "03-photo-03.jpg", "Open-riser staircase"),
    image("s2488286", "04-photo-04.jpg", "Living room with a stone fireplace"),
    image("s2488286", "05-photo-05.jpg", "Marble island in a white kitchen"),
    image("s2488286", "06-photo-06.jpg", "Kitchen sink by a window"),
    image("s2488286", "07-photo-07.jpg", "Dining table with white chairs"),
    image("s2488286", "08-photo-08.jpg", "Bedroom with floral wallpaper"),
    image("s2488300", "01-photo-01.jpg", "Shore house with balconies"),
    image("s2488300", "02-photo-02.jpg", "Floating stair treads"),
    image("s2488300", "03-photo-03.jpg", "Stair and glass railing"),
    image("s2488300", "04-photo-04.jpg", "Bright living room with fireplace"),
    image("s2488300", "05-photo-05.jpg", "Marble counter styled with fruit"),
    image("s2488300", "06-photo-06.jpg", "White kitchen and dining area"),
    image("s2488300", "07-photo-07.jpg", "Dining room with pendant light"),
    image("s2488300", "08-photo-08.jpg", "Bedroom with a statement wall"),
  ],
};
