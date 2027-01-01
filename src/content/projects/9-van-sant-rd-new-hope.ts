import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9-van-sant-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9-van-sant-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9-van-sant-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9-van-sant-rd-new-hope",
  title: "9 Van Sant Rd, New Hope",
  description:
    "Real estate photography of 9 Van Sant Rd, a cream colonial on expansive lawns with a granite kitchen and garden patio in New Hope, PA, listed by Cary Simons.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-24",
      source: { system: "hdphotohub", siteId: 266961 },
    },
  ],

  address: "9 Van Sant Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 9 Van Sant Rd in New Hope in May 2021.",
    "A stately colonial set back on striped lawns, a cherry and granite kitchen, a white island kitchen detail and a garden patio stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entrance drive with a sign beneath mature shade trees"),
    image("main", "02-photo-02.jpg", "Kitchen with cherry cabinets, granite counters and hardwood floors"),
    image("main", "03-photo-03.jpg", "Sitting room with a pink sofa and colourful rug"),
    image("main", "04-photo-04.jpg", "Bathroom with a vanity and patterned shower curtain"),
    image("main", "05-photo-05.jpg", "Stone garden patio beside the house among shrubs"),
    image("main", "06-photo-06.jpg", "Aerial of the colonial on broad striped lawns"),
    image("main", "07-photo-07.jpg", "Colonial home with a long driveway and mature trees"),
    image("main", "08-photo-08.jpg", "White island kitchen with hardwood floors"),
  ],
};
