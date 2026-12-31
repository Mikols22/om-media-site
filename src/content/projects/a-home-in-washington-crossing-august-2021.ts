import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-washington-crossing-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-washington-crossing-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-washington-crossing-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-washington-crossing-august-2021",
  title: "A Classic Colonial With an Open Staircase — Washington Crossing",
  description:
    "Real estate photography of a classic colonial with an open wood staircase, cherry kitchen and park-like lawn in Washington Crossing, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-25",
      source: { system: "hdphotohub", siteId: 356329 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Washington Crossing home in August 2021. The photos show a colonial glowing at golden hour, a bright dining room, a cherry kitchen with stainless appliances and a sweeping open staircase.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home glowing at golden hour behind a broad lawn"),
    image("main", "02-photo-02.jpg", "Front of the colonial framed by mature trees"),
    image("main", "03-photo-03.jpg", "Dining room with a chandelier, hardwood floors and white trim"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets and stainless wall ovens"),
    image("main", "05-photo-05.jpg", "Looking down a curved open staircase with a lantern pendant"),
    image("main", "06-photo-06.jpg", "Upstairs landing with a white railing and hardwood floors"),
    image("main", "07-photo-07.jpg", "Child's room with playful wall decals and a walk-in closet"),
    image("main", "08-photo-08.jpg", "Rear of the home with a wide green lawn and trees"),
  ],
};
