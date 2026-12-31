import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/411-s-18th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/411-s-18th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/411-s-18th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "411-s-18th-st-philadelphia",
  title: "411 S 18th St, Philadelphia",
  description:
    "Real estate photography of 411 S 18th St, a brick city rowhome with a green front door and dark wood kitchen in Philadelphia, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-05",
      source: { system: "hdphotohub", siteId: 357955 },
    },
  ],

  address: "411 S 18th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in September 2021. The photos show a classic brick facade with a deep green door and window boxes, a kitchen with dark wood cabinetry and green walls, and bright, freshly painted rooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Green front door with brass house number 411 on a historic city street"),
    image("main", "02-photo-02.jpg", "Room with green-painted wainscoting, carpet and a ceiling fan"),
    image("main", "03-photo-03.jpg", "View through doorways to a bright window and white trim"),
    image("main", "04-photo-04.jpg", "Kitchen with dark wood cabinets, green walls and a centre island"),
    image("main", "05-photo-05.jpg", "Kitchen with stainless appliances, dark cabinetry and under-cabinet lighting"),
    image("main", "06-photo-06.jpg", "Bright room with light wood floors and a wall-mounted TV"),
    image("main", "07-photo-07.jpg", "Brick rowhome facade with window boxes and a green door"),
    image("main", "08-photo-08.jpg", "Brick front stoop and green door with the city skyline beyond"),
  ],
};
