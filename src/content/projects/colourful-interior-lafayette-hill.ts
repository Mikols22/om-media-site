import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/colourful-interior-lafayette-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/colourful-interior-lafayette-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/colourful-interior-lafayette-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "colourful-interior-lafayette-hill",
  title: "A Colourful Interior — Lafayette Hill",
  description:
    "Interior design photography of a colourful home in Lafayette Hill, PA by JasperMoon Interiors — sea-glass walls, patterned tile and curated decor.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-16",
      source: { system: "hdphotohub", siteId: 2662459 },
    },
  ],

  locality: "Lafayette Hill, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "JasperMoon Interiors",
      role: "Interior Designer",
    },
  ],

  intro: [
    "OM Media photographed this home for JasperMoon Interiors in December 2025.",
    "Soft aqua walls, a sculptural bookcase, teal tile and terracotta patterned floors give each room a joyful, collected personality.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a sculptural wood bookcase"),
    image("main", "02-photo-02.jpg", "Bookcase styled with ceramics and art"),
    image("main", "03-photo-03.jpg", "Bedroom with a live-edge bed and blue rug"),
    image("main", "04-photo-04.jpg", "Teal tiled bath with a round mirror"),
    image("main", "05-photo-05.jpg", "Bath vanity with arched mirror"),
    image("main", "06-photo-06.jpg", "Teal tile and patterned floor detail"),
    image("main", "07-photo-07.jpg", "Terracotta and white patterned tile floor"),
    image("main", "08-photo-08.jpg", "Framed art over a wood console"),
  ],
};
