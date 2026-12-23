import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/679a-rose-hollow-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/679a-rose-hollow-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/679a-rose-hollow-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "679a-rose-hollow-dr-yardley",
  title: "679A Rose Hollow Dr, Yardley",
  description:
    "Real estate photography of 679A Rose Hollow Dr, a bright townhome with a red front door and a sunny dining area in Yardley, PA, listed by Mary Mazza and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-15",
      source: { system: "hdphotohub", siteId: 1400612 },
    },
  ],

  address: "679A Rose Hollow Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 679A Rose Hollow Dr in April 2024.",
    "The photos show a cheerful red front door, a sunlit dining area, a kitchen with wood cabinets, a crisp bedroom, a laundry room and a townhome exterior with a garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Entry hall with a red front door"),
    image("main", "02-photo-02.jpg", "Dining area with a round table and bright windows"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and granite counters"),
    image("main", "04-photo-04.jpg", "Bedroom with blue-patterned bedding"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity"),
    image("main", "06-photo-06.jpg", "Laundry room with white washer and dryer"),
    image("main", "07-photo-07.jpg", "Side yard with shrubs beside the townhome"),
    image("main", "08-photo-08.jpg", "Townhome exterior with a garage and driveway"),
  ],
};
