import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-dublin-november-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-dublin-november-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-dublin-november-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-dublin-november-2021",
  title: "A Family Colonial with a Bright Kitchen — Dublin",
  description:
    "Photography of a two-story colonial home with an open kitchen, a home office and a backyard play set in Dublin, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-10",
      source: { system: "hdphotohub", siteId: 419790 },
    },
  ],

  locality: "Dublin, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Dublin home in November 2021. The photos show a two-story colonial with a front porch, an open kitchen and dining area with hardwood floors and cheerful bedrooms in yellow and turquoise.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story colonial with a front porch and garage"),
    image("main", "02-photo-02.jpg", "Office with a desk, an aquarium and a staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and an island open to the dining area"),
    image("main", "04-photo-04.jpg", "Laundry room with a white washer and dryer"),
    image("main", "05-photo-05.jpg", "Yellow bedroom with a wooden bunk bed"),
    image("main", "06-photo-06.jpg", "Bedroom with a turquoise accent wall"),
    image("main", "07-photo-07.jpg", "Bathroom with a dark vanity and framed mirror"),
    image("main", "08-photo-08.jpg", "Rear of the home with a play set and lawn"),
  ],
};
