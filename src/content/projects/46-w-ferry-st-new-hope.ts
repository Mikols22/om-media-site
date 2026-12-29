import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/46-w-ferry-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/46-w-ferry-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/46-w-ferry-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "46-w-ferry-st-new-hope",
  title: "46 W Ferry St, New Hope",
  description:
    "Real estate photography of 46 W Ferry St, a historic home with a covered front porch, white kitchen with a red backsplash and private stone patio in New Hope, PA, listed by Stefan Dahlmark. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-11",
      source: { system: "hdphotohub", siteId: 490701 },
    },
  ],

  address: "46 W Ferry St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 46 W Ferry St in March 2022.",
    "The photos show the home on a village street, a porch with blue outdoor seating, a white kitchen with a farmhouse sink and red tile, pine-ceilinged bedrooms and a fenced patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic home on a tree-lined New Hope street"),
    image("main", "02-photo-02.jpg", "Covered front porch with blue cushioned seating and dark trim"),
    image("main", "03-photo-03.jpg", "Bathroom with a white vanity and wall art"),
    image("main", "04-photo-04.jpg", "White kitchen with a farmhouse sink, black counters and red tile backsplash"),
    image("main", "05-photo-05.jpg", "Bedroom with floral bedding and a ceiling light"),
    image("main", "06-photo-06.jpg", "Brass fixture on a pale wall"),
    image("main", "07-photo-07.jpg", "Bedroom with a knotty-pine ceiling"),
    image("main", "08-photo-08.jpg", "Fenced stone patio with a bistro table"),
  ],
};
