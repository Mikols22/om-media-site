import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/14-pelham-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/14-pelham-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/14-pelham-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "14-pelham-rd-philadelphia",
  title: "14 Pelham Rd, Philadelphia",
  description:
    "Real estate photography of 14 Pelham Rd, a renovated white colonial with a navy-island kitchen and spa-style baths in Philadelphia, PA, listed by Kim Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-15",
      source: { system: "hdphotohub", siteId: 2125861 },
    },
  ],

  address: "14 Pelham Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 14 Pelham Rd in Philadelphia in April 2025.",
    "The photos show the crisp white façade with a navy door, light oak floors, a living room with a fireplace, a kitchen with a navy island and brass pendants, and bright baths with a freestanding tub and floating oak vanity.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a navy front door and landscaped beds"),
    image("main", "02-photo-02.jpg", "Living room with a fireplace and light oak floors"),
    image("main", "03-photo-03.jpg", "Kitchen with a navy island, brass pendants and stainless hood"),
    image("main", "04-photo-04.jpg", "Bright room with windows on two walls and oak floors"),
    image("main", "05-photo-05.jpg", "Bathroom with a white tiled tub"),
    image("main", "06-photo-06.jpg", "Rear of the house with pink azaleas in bloom"),
    image("main", "07-photo-07.jpg", "Bathroom with a freestanding tub and glass shower"),
    image("main", "08-photo-08.jpg", "Floating light oak double vanity with open shelving"),
  ],
};
