import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/13-estates-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/13-estates-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/13-estates-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "13-estates-dr-doylestown",
  title: "13 Estates Dr, Doylestown",
  description:
    "Real estate photography of 13 Estates Dr, a brick-and-stone home with a freeform pool, spa and landscaped grounds in Doylestown, PA, listed by Gina Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-22",
      source: { system: "hdphotohub", siteId: 246683 },
    },
  ],

  address: "13 Estates Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 13 Estates Dr in Doylestown in April 2021.",
    "A stone-accented facade, an aerial of the freeform pool and spa, a billiard room and a paver pool deck with loungers stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-and-stone home with landscaped front"),
    image("main", "02-photo-02.jpg", "Aerial of the home, freeform pool and lawn"),
    image("main", "03-photo-03.jpg", "Living room with a patterned rug and bay windows"),
    image("main", "04-photo-04.jpg", "Billiard room with burgundy walls"),
    image("main", "05-photo-05.jpg", "Bedroom with a sitting area and built-in shelves"),
    image("main", "06-photo-06.jpg", "Rear of the home with the pool and striped lawn"),
    image("main", "07-photo-07.jpg", "Pool with a spa and stone waterfall"),
    image("main", "08-photo-08.jpg", "Paver pool deck with lounge chairs"),
  ],
};
