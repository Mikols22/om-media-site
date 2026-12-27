import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/886-n-ringgold-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/886-n-ringgold-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/886-n-ringgold-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "886-n-ringgold-st-philadelphia",
  title: "886 N Ringgold St, Philadelphia",
  description:
    "Real estate photography of 886 N Ringgold St, a brick rowhome with a maple kitchen and soaking tub in Philadelphia, PA, listed by Team Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-28",
      source: { system: "hdphotohub", siteId: 746853 },
    },
  ],

  address: "886 N Ringgold St, Philadelphia, PA",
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
    "OM Media photographed 886 N Ringgold St in September 2022.",
    "The photos show a red-brick rowhome on a tree-lined street, a maple kitchen with dark counters, a living room filled with art and a bathroom with a corner soaking tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhomes along a tree-lined street"),
    image("main", "02-photo-02.jpg", "Kitchen with maple cabinets and a terracotta tile floor"),
    image("main", "03-photo-03.jpg", "White powder room with a pedestal sink"),
    image("main", "04-photo-04.jpg", "Living room with artwork and a staircase"),
    image("main", "05-photo-05.jpg", "Kitchen with maple cabinets and dark counters"),
    image("main", "06-photo-06.jpg", "Bathroom with a corner soaking tub"),
    image("main", "07-photo-07.jpg", "Workroom with a counter and framed photos"),
    image("main", "08-photo-08.jpg", "Front steps and doorway on the brick street"),
  ],
};
