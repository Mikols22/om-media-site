import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/505-pine-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/505-pine-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/505-pine-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "505-pine-st-philadelphia",
  title: "505 Pine St, Philadelphia",
  description:
    "Real estate photography of 505 Pine St, a Society Hill home with an exposed-brick living room, a private walled garden and a tree-lined historic street in Philadelphia, PA, listed by Melanie Stecura. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-19",
      source: { system: "hdphotohub", siteId: 480147 },
    },
  ],

  address: "505 Pine St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 505 Pine St in February 2022.",
    "The photos show a living room with exposed brick, a walled brick garden patio, a kitchen with a breakfast table and the charming streetscape of Pine Street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a television and plants by the window"),
    image("main", "02-photo-02.jpg", "Brick-walled garden patio with a grill"),
    image("main", "03-photo-03.jpg", "Bathroom with a white vanity and mirror"),
    image("main", "04-photo-04.jpg", "Living room with an exposed brick wall and seating"),
    image("main", "05-photo-05.jpg", "Bathroom with a floral shower curtain"),
    image("main", "06-photo-06.jpg", "Bedroom with a clothing rack and red rug"),
    image("main", "07-photo-07.jpg", "Kitchen with a breakfast table and stainless refrigerator"),
    image("main", "08-photo-08.jpg", "Tree-lined Pine Street with historic brick homes"),
  ],
};
