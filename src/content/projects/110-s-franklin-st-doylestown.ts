import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/110-s-franklin-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/110-s-franklin-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/110-s-franklin-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "110-s-franklin-st-doylestown",
  title: "110 S Franklin St, Doylestown",
  description:
    "Real estate photography of 110 S Franklin St, a Victorian home with a turret, a wraparound porch and stained glass in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-08",
      source: { system: "hdphotohub", siteId: 390846 },
    },
  ],

  address: "110 S Franklin St, Doylestown, PA",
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
    "OM Media photographed 110 S Franklin St for Clinton Polchan in October 2021. The listing shows a yellow Victorian with a corner turret and wraparound porch, a formal dining room with an arched doorway, a colourful stained-glass window and a garden deck under a red umbrella.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Yellow Victorian home with a turret and wraparound porch"),
    image("main", "02-photo-02.jpg", "Garden deck with a red umbrella and dining table"),
    image("main", "03-photo-03.jpg", "Rear of the home with a deck and garden"),
    image("main", "04-photo-04.jpg", "Dining room with an arched doorway and chandelier"),
    image("main", "05-photo-05.jpg", "Living room with a chandelier, fireplace and leather armchair"),
    image("main", "06-photo-06.jpg", "Hallway with yellow walls and hardwood floors"),
    image("main", "07-photo-07.jpg", "Stained-glass window beside a walk-in closet"),
    image("main", "08-photo-08.jpg", "Bathroom with yellow beadboard wainscoting"),
  ],
};
