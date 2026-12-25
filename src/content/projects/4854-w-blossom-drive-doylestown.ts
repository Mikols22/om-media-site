import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4854-w-blossom-drive-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4854-w-blossom-drive-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4854-w-blossom-drive-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4854-w-blossom-drive-doylestown",
  title: "4854 W Blossom Drive, Doylestown",
  description:
    "Real estate photography of 4854 W Blossom Drive, a brick-front colonial with a two-storey family room and rear deck in Doylestown, PA, listed by Sarah Peters and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-05",
      source: { system: "hdphotohub", siteId: 992353 },
    },
  ],

  address: "4854 W Blossom Drive, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown listing in June 2023.",
    "Highlights include a brick façade with white porch, a deck with green cushions, a soaring family room with a fireplace beside the kitchen, gold pendant lights and a serene primary bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial with white porch"),
    image("main", "02-photo-02.jpg", "Rear deck with rocking chairs and green cushions"),
    image("main", "03-photo-03.jpg", "Two-storey family room with fireplace and kitchen"),
    image("main", "04-photo-04.jpg", "Kitchen island with gold pendant lights"),
    image("main", "05-photo-05.jpg", "Two-storey entry with staircase"),
    image("main", "06-photo-06.jpg", "Primary bedroom with tray ceiling"),
    image("main", "07-photo-07.jpg", "Bright empty room with carpet"),
    image("main", "08-photo-08.jpg", "Room with carpet and doorway"),
  ],
};
