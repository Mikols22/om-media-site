import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/208-rockwood-path-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/208-rockwood-path-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/208-rockwood-path-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "208-rockwood-path-new-hope",
  title: "208 Rockwood Path, New Hope",
  description:
    "Real estate photography of 208 Rockwood Path, a stately colonial with a curved drive, marble bath and stone patio on wooded grounds in New Hope, PA, listed by Linda Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-28",
      source: { system: "hdphotohub", siteId: 203011 },
    },
  ],

  address: "208 Rockwood Path, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 208 Rockwood Path for Linda Danese in January 2021.",
    "The photos show a wet bar with glass cabinetry, a striped-floor game room, a marble primary bath and a stone patio with outdoor dining.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a curved driveway and mature trees"),
    image("main", "02-photo-02.jpg", "Wet bar with dark wood cabinets and glass doors"),
    image("main", "03-photo-03.jpg", "Recreation room with a striped floor and fitness equipment"),
    image("main", "04-photo-04.jpg", "Bathroom with a marble floor and double vanity"),
    image("main", "05-photo-05.jpg", "Jetted tub by a window with swag curtains"),
    image("main", "06-photo-06.jpg", "Aerial view of the home among trees"),
    image("main", "07-photo-07.jpg", "Stone patio with an umbrella table and lanterns"),
    image("main", "08-photo-08.jpg", "Covered entry with stone columns and a wreath"),
  ],
};
