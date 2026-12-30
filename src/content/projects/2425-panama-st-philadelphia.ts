import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2425-panama-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2425-panama-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2425-panama-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2425-panama-st-philadelphia",
  title: "2425 Panama St, Philadelphia",
  description:
    "Real estate photography of 2425 Panama St, a renovated Rittenhouse-area rowhome with a fireplace and a white chef's kitchen in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-10",
      source: { system: "hdphotohub", siteId: 418795 },
    },
  ],

  address: "2425 Panama St, Philadelphia, PA",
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
    "OM Media photographed 2425 Panama St for Team Whetzel in November 2021. The listing shows a charcoal-painted rowhome with a black front door, a living room with a wood-burning fireplace, a white kitchen with open shelves and a pro-style range, and a bold geometric-wallpapered powder room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a fireplace, mounted TV and cream sofa beside the staircase"),
    image("main", "02-photo-02.jpg", "Fireplace with a fire burning below a mounted TV"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets, open shelves and a stainless range"),
    image("main", "04-photo-04.jpg", "White kitchen corner with open shelving and a window"),
    image("main", "05-photo-05.jpg", "Powder room with geometric black-and-white wallpaper and a pedestal sink"),
    image("main", "06-photo-06.jpg", "Hallway with a framed mirror and hardwood floors"),
    image("main", "07-photo-07.jpg", "Charcoal rowhome facade with a black door and wreath"),
    image("main", "08-photo-08.jpg", "Fireplace and mounted TV with a potted plant"),
  ],
};
