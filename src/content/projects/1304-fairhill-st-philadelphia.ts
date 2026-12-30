import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1304-fairhill-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1304-fairhill-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1304-fairhill-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1304-fairhill-st-philadelphia",
  title: "1304 Fairhill St, Philadelphia",
  description:
    "Real estate photography of 1304 Fairhill St, a brick rowhome with an exposed-brick staircase and a renovated kitchen in Philadelphia, PA, listed by Jason Kravitz and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-02",
      source: { system: "hdphotohub", siteId: 411926 },
    },
  ],

  address: "1304 Fairhill St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1304 Fairhill St for Jason Kravitz in November 2021. The listing shows a red-brick rowhome with an exposed-brick wall along the staircase, a kitchen with wood cabinets and stainless appliances and a modern bath with a floating vanity.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living area with an exposed-brick wall, staircase and breakfast bar"),
    image("main", "02-photo-02.jpg", "Bathroom with a floating dark vanity and patterned curtain"),
    image("main", "03-photo-03.jpg", "Room with a bookshelf, a desk and framed prints"),
    image("main", "04-photo-04.jpg", "Bathroom with a white sink and blue walls"),
    image("main", "05-photo-05.jpg", "Basement laundry with a washer and dryer"),
    image("main", "06-photo-06.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "07-photo-07.jpg", "Red-brick rowhome on the corner"),
    image("main", "08-photo-08.jpg", "Front of the brick rowhome with window boxes"),
  ],
};
