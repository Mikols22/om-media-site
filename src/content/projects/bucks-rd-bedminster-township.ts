import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bucks-rd-bedminster-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bucks-rd-bedminster-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bucks-rd-bedminster-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bucks-rd-bedminster-township",
  title: "Bucks Rd, Bedminster Township",
  description:
    "Real estate photography of a wooded parcel on Bucks Rd with sweeping countryside views in Bedminster Township, PA, listed by Lisa Povlow. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-23",
      source: { system: "hdphotohub", siteId: 231712 },
    },
  ],

  address: "Bucks Rd, Bedminster Township, PA",
  locality: "Bedminster Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed Bucks Rd for Lisa Povlow in March 2021.",
    "Aerial views capture the wooded acreage, open fields and rolling Bucks County farmland stretching to the horizon.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view over woodland and fields toward rolling countryside"),
    image("main", "02-photo-02.jpg", "Aerial view of open meadow and neighbouring homes under blue sky"),
    image("main", "03-photo-03.jpg", "Aerial view across wooded land with homes at its edge"),
    image("main", "04-photo-04.jpg", "Aerial view of a wooded parcel with a path cutting through the trees"),
    image("main", "05-photo-05.jpg", "Overhead view of woodland bordering homes with pools"),
    image("main", "06-photo-06.jpg", "Overhead view of the wooded lot beside a home with a pool"),
    image("main", "07-photo-07.jpg", "Aerial view of a hilltop home surrounded by farmland"),
    image("main", "08-photo-08.jpg", "Aerial view of a winding driveway through wooded land"),
  ],
};
