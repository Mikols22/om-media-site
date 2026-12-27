import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/boyds-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/boyds-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/boyds-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "boyds-philadelphia",
  title: "Boyd's Philadelphia — Fashion and Tailoring",
  description:
    "Brand photography for Boyd's, the clothing store on Chestnut Street in Philadelphia, PA, and its Wayne location, covering the showrooms, tailoring workshop and team, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-12",
      source: { system: "hdphotohub", siteId: 746782 },
    },
    {
      id: "s746781",
      label: "October 2022",
      date: "2022-10-11",
      source: { system: "hdphotohub", siteId: 746781 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["commercial", "lifestyle"],
  services: ["Brand photography", "Interior photography"],

  credits: [
    {
      name: "Boyd's",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed Boyd's in October 2022.",
    "The photos show the flagship building and street, racks of tailored suits, the in-house tailoring workshop, bright retail floors, a branded delivery van and behind-the-scenes moments from the shoot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the store and surrounding street"),
    image("main", "02-photo-02.jpg", "Row of dark tailored suit jackets on a rack"),
    image("main", "03-photo-03.jpg", "Three men in suits on a white staircase"),
    image("main", "04-photo-04.jpg", "Tailor at work in a bright workroom"),
    image("main", "05-photo-05.jpg", "Tailor working at a sewing station"),
    image("main", "06-photo-06.jpg", "Display of a white jacket in a glass case"),
    image("main", "07-photo-07.jpg", "Retail floor with suit racks beneath a curved ceiling"),
    image("main", "08-photo-08.jpg", "Black Boyd's delivery van outside the store"),
    image("s746781", "01-photo-01.jpg", "Chestnut Street view toward the Center City skyline"),
    image("s746781", "02-photo-02.jpg", "Three men in suits in a white showroom"),
    image("s746781", "03-photo-03.jpg", "Video shoot with a camera rig in the store"),
    image("s746781", "04-photo-04.jpg", "Tailor working beside racks of thread"),
    image("s746781", "05-photo-05.jpg", "Black handbag on display"),
    image("s746781", "06-photo-06.jpg", "Shopper browsing a display of handbags"),
    image("s746781", "07-photo-07.jpg", "Boutique with gold clothing racks and a central table"),
    image("s746781", "08-photo-08.jpg", "Exterior of the stone-faced store building"),
  ],
};
