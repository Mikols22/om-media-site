import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1500-chestnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1500-chestnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1500-chestnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1500-chestnut-st-philadelphia",
  title: "1500 Chestnut St, Philadelphia",
  description:
    "Real estate photography of 1500 Chestnut St, a Center City condominium with hardwood floors and a cherry kitchen in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-13",
      source: { system: "hdphotohub", siteId: 759650 },
    },
  ],

  address: "1500 Chestnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1500 Chestnut St in October 2022.",
    "The photos show rich hardwood floors throughout, a cherry kitchen with stainless appliances, soft-coloured bedrooms and a staged living room and bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a navy accent wall and hardwood floors"),
    image("main", "02-photo-02.jpg", "Open kitchen with cherry cabinets and stainless appliances"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets and a breakfast counter"),
    image("main", "04-photo-04.jpg", "Bedroom with mint-green walls and hardwood floors"),
    image("main", "05-photo-05.jpg", "Room with light-blue walls and hardwood floors"),
    image("main", "06-photo-06.jpg", "Hallway with closets and pale blue walls"),
    image("main", "07-photo-07.jpg", "Staged living room with white sofas and a TV"),
    image("main", "08-photo-08.jpg", "Staged bedroom with grey bedding and artwork"),
  ],
};
