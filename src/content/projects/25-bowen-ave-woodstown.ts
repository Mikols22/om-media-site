import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/25-bowen-ave-woodstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/25-bowen-ave-woodstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/25-bowen-ave-woodstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "25-bowen-ave-woodstown",
  title: "25 Bowen Ave, Woodstown",
  description:
    "Real estate photography of 25 Bowen Ave, a white Victorian-style home with a sweeping lawn in Woodstown, NJ, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-11",
      source: { system: "hdphotohub", siteId: 915228 },
    },
  ],

  address: "25 Bowen Ave, Woodstown, NJ",
  locality: "Woodstown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 25 Bowen Ave in April 2023.",
    "The listing shows a white home framed by spring trees, a grand wood staircase, a cherry kitchen with an island, a home office and a living room with a fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White Victorian-style home with spring trees in Woodstown"),
    image("main", "02-photo-02.jpg", "Broad green lawn around the home"),
    image("main", "03-photo-03.jpg", "Foyer with a wood staircase and patterned rug"),
    image("main", "04-photo-04.jpg", "Powder room with a pedestal sink and wainscoting"),
    image("main", "05-photo-05.jpg", "Kitchen with cherry cabinets, an island and hardwood floors"),
    image("main", "06-photo-06.jpg", "Home office with a desk and framed art"),
    image("main", "07-photo-07.jpg", "Bathroom with a white double vanity"),
    image("main", "08-photo-08.jpg", "Living room with a fireplace, armchairs and patterned rug"),
  ],
};
