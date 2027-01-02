import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2101-market-st-unit-1703-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2101-market-st-unit-1703-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2101-market-st-unit-1703-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2101-market-st-unit-1703-philadelphia",
  title: "2101 Market St unit 1703, Philadelphia",
  description:
    "Real estate photography of 2101 Market St unit 1703, a high-rise condo with floor-to-ceiling windows and Center City skyline views in Philadelphia, PA, listed by Jason Kravitz. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-02",
      source: { system: "hdphotohub", siteId: 237513 },
    },
  ],

  address: "2101 Market St unit 1703, Philadelphia, PA",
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
    "OM Media photographed unit 1703 at 2101 Market St for Jason Kravitz in April 2021.",
    "Floor-to-ceiling glass frames the Philadelphia skyline from the living room and bedroom, with a sleek walnut-and-white kitchen at the centre of the home.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with a white sectional and floor-to-ceiling windows looking over the Philadelphia skyline"),
    image("main", "02-photo-02.jpg", "Bedroom with a wall of glass and city tower views"),
    image("main", "03-photo-03.jpg", "Bathroom with a white vanity, large mirror and tub"),
    image("main", "04-photo-04.jpg", "Open living area with a white sofa, yellow accent chairs and corner windows"),
    image("main", "05-photo-05.jpg", "Dining area with a wood table under globe pendant lights beside the kitchen"),
    image("main", "06-photo-06.jpg", "Modern kitchen with walnut cabinetry, built-in ovens and a white island with yellow stools"),
    image("main", "07-photo-07.jpg", "Hallway with framed colourful art and a decorative lizard wall sculpture"),
    image("main", "08-photo-08.jpg", "Bedroom with a grey-covered bed, floor mirror and large abstract artwork"),
  ],
};
