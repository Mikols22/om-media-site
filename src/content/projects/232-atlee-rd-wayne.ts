import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/232-atlee-rd-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/232-atlee-rd-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/232-atlee-rd-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "232-atlee-rd-wayne",
  title: "232 Atlee Rd, Wayne",
  description:
    "Real estate photography of 232 Atlee Rd, a home with crisp white interiors and a stylish fireplace sitting room in Wayne, PA, listed by Lavinia Smerconish and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-17",
      source: { system: "hdphotohub", siteId: 1922108 },
    },
  ],

  address: "232 Atlee Rd, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 232 Atlee Rd in January 2025.",
    "The photos show a sitting room with wingback chairs by the fireplace, a walk-in closet with a round window, colorful bedrooms and an attic room finished with bold buffalo-check wallpaper.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sitting room with two wingback chairs beside a white fireplace"),
    image("main", "02-photo-02.jpg", "Walk-in closet with white shelving, a pink pendant light and round window"),
    image("main", "03-photo-03.jpg", "Bedroom with a black headboard, red pillows and a gray throw"),
    image("main", "04-photo-04.jpg", "Bedroom with a fireplace and a bed with red and gray pillows"),
    image("main", "05-photo-05.jpg", "Built-in shelves and a short stair in a white-paneled room"),
    image("main", "06-photo-06.jpg", "Bedroom with a black four-poster bed and plaid bedding"),
    image("main", "07-photo-07.jpg", "Attic room with black-and-white buffalo-check walls and a window bench"),
    image("main", "08-photo-08.jpg", "Attic room with buffalo-check walls, a bench and an exercise bar"),
  ],
};
