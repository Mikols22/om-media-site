import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/478-leverington-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/478-leverington-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/478-leverington-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "478-leverington-ave-philadelphia",
  title: "478 Leverington Ave, Philadelphia",
  description:
    "Real estate photography of 478 Leverington Ave, a modern three-storey home with a front porch, open kitchen and fenced yard in Philadelphia, PA, listed by Juliana Martell. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-23",
      source: { system: "hdphotohub", siteId: 218906 },
    },
  ],

  address: "478 Leverington Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 478 Leverington Ave for Juliana Martell in March 2021.",
    "The photos show a gas fireplace living room, an open dining area with pendant lights, a spa-style bath and a fenced backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Three-storey home with a covered front porch"),
    image("main", "02-photo-02.jpg", "Living room with a blue fireplace wall and hardwood floors"),
    image("main", "03-photo-03.jpg", "Dining area with a dark wood table under pendant lights"),
    image("main", "04-photo-04.jpg", "Kitchen with a white counter and stainless range hood"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and glass shower"),
    image("main", "06-photo-06.jpg", "Bathroom with a double vanity and glass shower"),
    image("main", "07-photo-07.jpg", "Family room with a blue sectional and wall-mounted TV"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck and fenced lawn"),
  ],
};
