import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3600-jacob-stout-rd-unit-7-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3600-jacob-stout-rd-unit-7-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3600-jacob-stout-rd-unit-7-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3600-jacob-stout-rd-unit-7-doylestown",
  title: "3600 Jacob Stout Rd. Unit 7, Doylestown",
  description:
    "Real estate photography of 3600 Jacob Stout Rd Unit 7, a townhome with a fireplace living room, granite kitchen and private patio in Doylestown, PA, listed by Robyn O'Hara.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-03",
      source: { system: "hdphotohub", siteId: 260841 },
    },
  ],

  address: "3600 Jacob Stout Rd. Unit 7, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3600 Jacob Stout Rd Unit 7 in Doylestown in May 2021.",
    "A living room with a white fireplace and arched mirror, a granite island kitchen, a bold blue bedroom and a flower-edged patio stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome entry with a black railing and walkway"),
    image("main", "02-photo-02.jpg", "Bedroom with deep blue walls and a ceiling fan"),
    image("main", "03-photo-03.jpg", "Bathroom with a glass shower and white vanity"),
    image("main", "04-photo-04.jpg", "Walk-in closet with colourful shelving"),
    image("main", "05-photo-05.jpg", "Living room with a white fireplace and sectional"),
    image("main", "06-photo-06.jpg", "Kitchen island with granite and a dining area"),
    image("main", "07-photo-07.jpg", "Powder room with a pedestal sink"),
    image("main", "08-photo-08.jpg", "Rear patio with flowers and white fencing"),
  ],
};
