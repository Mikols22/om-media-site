import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-construction-west-chester";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-construction-west-chester/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-construction-west-chester.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-construction-west-chester",
  title: "New Construction Homes — West Chester",
  description:
    "New construction photography of new homes in West Chester, PA for a Christine Leigh development — bright white kitchens, open stairs and finished lower levels.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-14",
      source: { system: "hdphotohub", siteId: 1355065 },
    },
    {
      id: "s298861",
      label: "June 2021",
      date: "2021-06-18",
      source: { system: "hdphotohub", siteId: 298861 },
    },
  ],

  locality: "West Chester, PA",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christine Leigh",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed new homes in this West Chester development across two shoots, for sales and marketing.",
    "Each set shows the finished product buyers are choosing: white shaker kitchens with islands, open stairs with oak rails, bright bedrooms, finished basements and the homes on their lots.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry foyer with a white staircase"),
    image("main", "02-photo-02.jpg", "Bright room with two windows"),
    image("main", "03-photo-03.jpg", "White kitchen with an island and pendant lights"),
    image("main", "04-photo-04.jpg", "Finished lower level with a stair"),
    image("main", "05-photo-05.jpg", "Bath with a black-framed glass shower"),
    image("main", "06-photo-06.jpg", "Upstairs landing with an arched window"),
    image("main", "07-photo-07.jpg", "White kitchen sink with a black faucet"),
    image("main", "08-photo-08.jpg", "New colonial among trees under a blue sky"),
    image("s298861", "01-photo-01.jpg", "White kitchen cabinetry with a gas range"),
    image("s298861", "02-photo-02.jpg", "Kitchen island and breakfast area"),
    image("s298861", "03-photo-03.jpg", "Bright empty bedroom"),
    image("s298861", "04-photo-04.jpg", "New home with a rear deck"),
    image("s298861", "05-photo-05.jpg", "Primary bath with a double vanity"),
    image("s298861", "06-photo-06.jpg", "Bedroom with a large window"),
    image("s298861", "07-photo-07.jpg", "Entry with double doors and a staircase"),
    image("s298861", "08-photo-08.jpg", "Staircase with dark treads and white balusters"),
  ],
};
