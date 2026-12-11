import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/261-s-22nd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/261-s-22nd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/261-s-22nd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbun8r02q03mnpz6dnv3ly. */
export const project: Project = {
  slug: "261-s-22nd-st-philadelphia",
  title: "261 S 22nd St, Philadelphia",
  description:
    "A Rittenhouse townhouse with a walled courtyard, a library wall on a ladder, and a white stair that runs the full height of the house.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-11-14",
      source: { system: "crm", projectId: "cmnnbun8r02q03mnpz6dnv3ly" },
    },
  ],

  address: "261 S 22nd St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
      company: "Compass",
    },
  ],

  intro: [
    "Brick on a tree-lined street a few blocks off the square, with a green garage door and almost nothing else to give away what is behind it.",
    "What is behind it: a walled courtyard with a glass-tile green wall, cherry millwork through the main floors, a library wall with a rolling ladder, and a sculptural white stair winding up four storeys. There is a lift as well, which is the detail that sells a townhouse of this height.",
    "Photographed in November, so the courtyard has lost its leaves and the city light comes in low and long.",
  ],

  images: [
    image("main", "01-townhouse-street.jpg", "The brick townhouse on a tree-lined Rittenhouse street"),
    image("main", "02-courtyard.jpg", "The walled courtyard with seating and planting against brick"),
    image("main", "03-green-tile-wall.jpg", "A glass-tile green wall running the height of the courtyard"),
    image("main", "04-library-ladder.jpg", "A library wall with a rolling ladder on a brass rail"),
    image("main", "05-kitchen-walnut.jpg", "Kitchen with a walnut island and city light through the window"),
    image("main", "06-kitchen-mosaic.jpg", "The range wall with a mosaic splashback and cherry cabinetry"),
    image("main", "07-living-built-ins.jpg", "Living room with a fireplace and built-in cabinetry either side"),
    image("main", "08-white-stair.jpg", "The sculptural white stair seen winding up from below"),
    image("main", "09-bedroom-city.jpg", "A bedroom with the city through the window beside the bed"),
    image("main", "10-skyline-terrace.jpg", "The Philadelphia skyline from the upper terrace"),
  ],
};
