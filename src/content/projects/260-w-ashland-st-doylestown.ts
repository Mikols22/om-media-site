import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/260-w-ashland-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/260-w-ashland-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/260-w-ashland-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "260-w-ashland-st-doylestown",
  title: "260 W Ashland St, Doylestown",
  description:
    "Real estate photography of 260 W Ashland St, new-construction townhomes with hardwood floors and white kitchens in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-03",
      source: { system: "hdphotohub", siteId: 470236 },
    },
    {
      id: "s338295",
      label: "August 2021",
      date: "2021-08-04",
      source: { system: "hdphotohub", siteId: 338295 },
    },
  ],

  address: "260 W Ashland St, Doylestown, PA",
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
    "OM Media photographed 260 W Ashland St for Clinton Polchan in August 2021 and February 2022. The photos show new townhomes with wide-plank hardwood floors, tiled glass showers, a gas fireplace and white kitchens with stainless appliances.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Tan townhomes with balconies and garages in winter"),
    image("main", "02-photo-02.jpg", "Open living area with dark hardwood floors flowing to the kitchen"),
    image("main", "03-photo-03.jpg", "Powder room with a pedestal sink and round mirror"),
    image("main", "04-photo-04.jpg", "Living space with hardwood floors and a staircase"),
    image("main", "05-photo-05.jpg", "Glass-enclosed shower with a tiled bench"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and double closet doors"),
    image("main", "07-photo-07.jpg", "Bedroom with a ceiling fan and a large window"),
    image("main", "08-photo-08.jpg", "Room with double doors and a built-in wet bar"),
    image("s338295", "01-photo-01.jpg", "Brick townhomes along a tree-lined street"),
    image("s338295", "02-photo-02.jpg", "Front entry with a black railing and a wood door"),
    image("s338295", "03-photo-03.jpg", "Bright room with honey hardwood floors and large windows"),
    image("s338295", "04-photo-04.jpg", "Glass shower stall beside a doorway"),
    image("s338295", "05-photo-05.jpg", "Long open floor with hardwood floors and a staircase"),
    image("s338295", "06-photo-06.jpg", "Lower-level room with hardwood floors and a stair"),
    image("s338295", "07-photo-07.jpg", "Living room with a gas fireplace and a wood front door"),
    image("s338295", "08-photo-08.jpg", "White kitchen with a gas cooktop, pendants and stainless appliances"),
  ],
};
