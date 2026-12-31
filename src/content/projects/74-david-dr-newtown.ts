import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/74-david-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/74-david-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/74-david-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "74-david-dr-newtown",
  title: "74 David Dr, Newtown",
  description:
    "Real estate photography of 74 David Dr, a brick-and-stone home with a stone fireplace, spa bath and deck in Newtown, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-06",
      source: { system: "hdphotohub", siteId: 329697 },
    },
  ],

  address: "74 David Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Newtown listing in August 2021. Highlights include a family room with a stone fireplace, a marble bath with a soaking tub and glass shower, a crystal-chandelier dining room and a deck over the back yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick and stone home with a two-car garage"),
    image("main", "02-photo-02.jpg", "Aerial view of the cul-de-sac neighbourhood"),
    image("main", "03-photo-03.jpg", "Family room with a stone fireplace and kitchen beyond"),
    image("main", "04-photo-04.jpg", "Deck with wicker seating and a grill overlooking the yard"),
    image("main", "05-photo-05.jpg", "Primary bath with a soaking tub, glass shower and double vanity"),
    image("main", "06-photo-06.jpg", "Dining room with a crystal chandelier and navy accent wall"),
    image("main", "07-photo-07.jpg", "Lower-level family room with carpet and sofas"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck and green lawn"),
  ],
};
