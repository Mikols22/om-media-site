import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/262-w-ashland-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/262-w-ashland-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/262-w-ashland-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "262-w-ashland-st-doylestown",
  title: "262 W Ashland St, Doylestown",
  description:
    "Real estate photography of 262 W Ashland St, a new brick townhome with an open kitchen and hardwood floors in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2022",
      date: "2022-12-19",
      source: { system: "hdphotohub", siteId: 817412 },
    },
  ],

  address: "262 W Ashland St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 262 W Ashland St in December 2022.",
    "The photos show a red-brick townhome row with dormers, an open kitchen and dining area, a primary bedroom with a ceiling fan and a walk-in closet.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick townhome row with dormers and white trim"),
    image("main", "02-photo-02.jpg", "Dining area with an open kitchen beyond"),
    image("main", "03-photo-03.jpg", "White kitchen with a dark island and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bedroom with carpet and a bed under a sloped ceiling"),
    image("main", "05-photo-05.jpg", "Walk-in closet with hanging clothes and shelves"),
    image("main", "06-photo-06.jpg", "Primary bedroom with a ceiling fan and hardwood floors"),
    image("main", "07-photo-07.jpg", "Stair landing with wood railing and shelves"),
    image("main", "08-photo-08.jpg", "Bedroom with a bed and carpet"),
  ],
};
