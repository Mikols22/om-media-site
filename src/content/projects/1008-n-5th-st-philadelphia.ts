import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1008-n-5th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1008-n-5th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1008-n-5th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1008-n-5th-st-philadelphia",
  title: "1008 N 5th St, Philadelphia",
  description:
    "A brick apartment building in Northern Liberties sold as an investment — the building, the block and the vacant units.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-02-20",
      source: { system: "hdphotohub", siteId: 818520 },
    },
  ],

  address: "1008 N 5th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An investment listing: a brick apartment building close to Center City. The aerials put it on the map; inside, the set sticks to the empty, freshly finished units so a buyer can see what they would be renting out, and leaves the tenants' homes out.",
  ],

  images: [
    image("main", "01-skyline.jpg", "The skyline from above Northern Liberties"),
    image("main", "02-building.jpg", "The brick building on its street"),
    image("main", "03-overhead.jpg", "The block from directly above"),
    image("main", "04-street.jpg", "The street and the building"),
    image("main", "05-unit.jpg", "An apartment's living room"),
    image("main", "06-kitchen.jpg", "An apartment kitchen"),
    image("main", "07-bath.jpg", "An apartment bath"),
    image("main", "08-unit-2.jpg", "A second apartment"),
    image("main", "09-beamed-unit.jpg", "An apartment under timber beams"),
    image("main", "10-courtyard.jpg", "The rear courtyard"),
  ],
};
