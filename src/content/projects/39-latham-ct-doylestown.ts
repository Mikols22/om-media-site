import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/39-latham-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/39-latham-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/39-latham-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "39-latham-ct-doylestown",
  title: "39 Latham Ct, Doylestown",
  description:
    "Real estate photography of 39 Latham Ct, a brick-front townhome with a wood kitchen and formal dining room in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-07",
      source: { system: "hdphotohub", siteId: 311413 },
    },
  ],

  address: "39 Latham Ct, Doylestown, PA",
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
    "OM Media photographed this Doylestown listing in July 2021. The photos show a brick entry framed by shrubs, a kitchen with wood cabinetry and a skylight, hardwood halls and a chandelier-lit dining room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with wood cabinets, an island and a skylight"),
    image("main", "02-photo-02.jpg", "Upstairs hallway with hardwood floors and a stair railing"),
    image("main", "03-photo-03.jpg", "Bedroom with white bedding and framed art"),
    image("main", "04-photo-04.jpg", "Brick-front townhome entry with landscaped shrubs"),
    image("main", "05-photo-05.jpg", "Dining room with a chandelier and wood furniture"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and pink curtain"),
    image("main", "07-photo-07.jpg", "Dining room with a wood table and crystal chandelier"),
    image("main", "08-photo-08.jpg", "Brick entry with a glass-panelled front door"),
  ],
};
