import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/42-w-bluebell-ln-mt-laurel-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/42-w-bluebell-ln-mt-laurel-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/42-w-bluebell-ln-mt-laurel-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "42-w-bluebell-ln-mt-laurel-township",
  title: "42 W Bluebell Ln, Mt Laurel Township",
  description:
    "42 W Bluebell Ln in Mt Laurel Township — listing photography for Allen Kravitz, August 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-10",
      source: { system: "hdphotohub", siteId: 1082718 },
    },
  ],

  address: "42 W Bluebell Ln, Mt Laurel Township, NJ",
  locality: "Mt Laurel Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Allen Kravitz's listing in August 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "42 W Bluebell Ln, Mt Laurel Township — photo 1"),
    image("main", "02-photo-02.jpg", "42 W Bluebell Ln, Mt Laurel Township — photo 2"),
    image("main", "03-photo-03.jpg", "42 W Bluebell Ln, Mt Laurel Township — photo 3"),
    image("main", "04-photo-04.jpg", "42 W Bluebell Ln, Mt Laurel Township — photo 4"),
    image("main", "05-photo-05.jpg", "42 W Bluebell Ln, Mt Laurel Township — photo 5"),
    image("main", "06-photo-06.jpg", "42 W Bluebell Ln, Mt Laurel Township — photo 6"),
    image("main", "07-photo-07.jpg", "42 W Bluebell Ln, Mt Laurel Township — photo 7"),
    image("main", "08-photo-08.jpg", "42 W Bluebell Ln, Mt Laurel Township — photo 8"),
  ],
};
