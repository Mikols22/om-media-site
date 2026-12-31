import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15-ginger-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15-ginger-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15-ginger-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15-ginger-ct-newtown",
  title: "15 Ginger Ct, Newtown",
  description:
    "Real estate photography of 15 Ginger Ct, a brick colonial with a stone patio and bright kitchen in Newtown, PA, listed by Gina Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-02",
      source: { system: "hdphotohub", siteId: 310174 },
    },
  ],

  address: "15 Ginger Ct, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Newtown listing in July 2021. The photos show a classic brick colonial with black shutters, a stone patio under a shade tree, a kitchen with an island and a four-poster bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with black shutters on a green lawn"),
    image("main", "02-photo-02.jpg", "Brick front with an American flag and shrubs"),
    image("main", "03-photo-03.jpg", "Stone patio with an umbrella table under a shade tree"),
    image("main", "04-photo-04.jpg", "Foyer with a wood staircase and dark front door"),
    image("main", "05-photo-05.jpg", "Powder room with green walls and a pedestal sink"),
    image("main", "06-photo-06.jpg", "Kitchen with an island and view to the family room"),
    image("main", "07-photo-07.jpg", "Bathroom with a glass shower and vanity"),
    image("main", "08-photo-08.jpg", "Bedroom with a four-poster bed"),
  ],
};
