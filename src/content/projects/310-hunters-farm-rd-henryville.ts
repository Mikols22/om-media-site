import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/310-hunters-farm-rd-henryville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/310-hunters-farm-rd-henryville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/310-hunters-farm-rd-henryville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "310-hunters-farm-rd-henryville",
  title: "310 Hunters Farm Rd, Henryville",
  description:
    "Real estate photography of 310 Hunters Farm Rd, a contemporary home with an indoor lap pool in the woods of Henryville, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-05",
      source: { system: "hdphotohub", siteId: 596294 },
    },
  ],

  address: "310 Hunters Farm Rd, Henryville, PA",
  locality: "Henryville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 310 Hunters Farm Rd in June 2022.",
    "The photos show a mustard-sided contemporary among tall trees, a calm bedroom, a jetted tub, a long wood kitchen and dining room, a glass-roofed indoor lap pool and a tower-like roofline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Contemporary home among tall trees"),
    image("main", "02-photo-02.jpg", "Mustard-sided home with a sunroom"),
    image("main", "03-photo-03.jpg", "Bedroom with beige walls and white bedding"),
    image("main", "04-photo-04.jpg", "Bathroom with a jetted tub and glass shower"),
    image("main", "05-photo-05.jpg", "Kitchen with a long wood island"),
    image("main", "06-photo-06.jpg", "Dining room with a long table and patterned chairs"),
    image("main", "07-photo-07.jpg", "Indoor lap pool under a glass roof"),
    image("main", "08-photo-08.jpg", "Home with a tower and stone chimney"),
  ],
};
