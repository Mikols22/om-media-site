import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/wismer-rd-bedminster-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/wismer-rd-bedminster-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/wismer-rd-bedminster-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "wismer-rd-bedminster-township",
  title: "Wismer Rd, Bedminster Township",
  description:
    "Aerial land photography of an open meadow parcel on Wismer Rd surrounded by woodland in Bedminster Township, PA, listed by Lisa Povlow and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-10",
      source: { system: "hdphotohub", siteId: 363757 },
    },
  ],

  address: "Wismer Rd, Bedminster Township, PA",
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
    "OM Media photographed this Bedminster Township land listing from the air in September 2021. The drone views show a broad green meadow ringed by woods, captured both in soft evening light and on a bright blue-sky day.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of an open meadow ringed by woodland in evening light"),
    image("main", "02-photo-02.jpg", "Aerial view of the meadow parcel and surrounding treeline"),
    image("main", "03-photo-03.jpg", "Aerial view across the green field toward the woods"),
    image("main", "04-photo-04.jpg", "Aerial view at sunset over the meadow and distant countryside"),
    image("main", "05-photo-05.jpg", "Aerial view of the bright green meadow on a sunny day"),
    image("main", "06-photo-06.jpg", "Aerial view of the parcel among rolling Bucks County farmland"),
    image("main", "07-photo-07.jpg", "Aerial view of the field bordered by trees and hedgerows"),
    image("main", "08-photo-08.jpg", "Aerial close view of the meadow and its wooded edges"),
  ],
};
