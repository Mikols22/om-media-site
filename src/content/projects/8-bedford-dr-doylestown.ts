import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-bedford-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-bedford-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-bedford-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8-bedford-dr-doylestown",
  title: "8 Bedford Dr, Doylestown",
  description:
    "Real estate photography of 8 Bedford Dr, a white farmhouse-style home on a wooded lot with a brick fireplace and spa-like bath in Doylestown, PA, listed by Dana Lansing. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-17",
      source: { system: "hdphotohub", siteId: 579724 },
    },
  ],

  address: "8 Bedford Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8 Bedford Dr in May 2022.",
    "Highlights include a brick fireplace beside the open kitchen, a window-lined landing, a freestanding tub and a lush green yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse-style home with a metal-roofed wing set on a green lawn among tall trees"),
    image("main", "02-photo-02.jpg", "Open living area with a brick fireplace and a view through to the kitchen"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets, a dark island and statement artwork on the wall"),
    image("main", "04-photo-04.jpg", "Upper landing with a row of windows looking out to the trees"),
    image("main", "05-photo-05.jpg", "Bedroom with a desk, ceiling fan and a window to the woods"),
    image("main", "06-photo-06.jpg", "Bathroom with a freestanding soaking tub, marble tile and brass fixtures"),
    image("main", "07-photo-07.jpg", "Unfinished basement with utility shelving and mechanicals"),
    image("main", "08-photo-08.jpg", "Rear of the white home with a deck overlooking the wooded yard"),
  ],
};
