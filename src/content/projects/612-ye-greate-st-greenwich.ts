import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/612-ye-greate-st-greenwich";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/612-ye-greate-st-greenwich/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/612-ye-greate-st-greenwich.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "612-ye-greate-st-greenwich",
  title: "612 Ye Greate St, Greenwich",
  description:
    "Real estate photography of 612 Ye Greate St, a historic cottage with a library and knotty-pine study in Greenwich, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-19",
      source: { system: "hdphotohub", siteId: 1371289 },
    },
  ],

  address: "612 Ye Greate St, Greenwich, NJ",
  locality: "Greenwich, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 612 Ye Greate St in March 2024.",
    "The photos show a cottage on a green lawn, a dining room with a rocking chair, a library lined with bookshelves, bedrooms with painted wood paneling, a screened porch and a warm knotty-pine study.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Gray cottage on a green lawn"),
    image("main", "02-photo-02.jpg", "Side view of the home among trees"),
    image("main", "03-photo-03.jpg", "Dining room with a wood table and rocking chair"),
    image("main", "04-photo-04.jpg", "Library lined with bookshelves"),
    image("main", "05-photo-05.jpg", "Bedroom with green paneling and a quilt"),
    image("main", "06-photo-06.jpg", "Bedroom with painted wood doors"),
    image("main", "07-photo-07.jpg", "Rear of the home with a screened porch"),
    image("main", "08-photo-08.jpg", "Knotty-pine study with built-in drawers"),
  ],
};
