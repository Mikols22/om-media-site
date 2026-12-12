import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/stone-manor-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/stone-manor-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/stone-manor-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbw6wv04xn3mnp9ug8gtq8. */
export const project: Project = {
  slug: "stone-manor-fort-washington",
  title: "A Stone Manor — Fort Washington",
  description:
    "A stone manor in Fort Washington photographed for the architects — twilight exteriors, a spiral stair from above, and a library with a door hidden in the bookcase.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-06-05",
      source: { system: "crm", projectId: "cmnnbw6wv04xn3mnp9ug8gtq8" },
    },
  ],

  locality: "Fort Washington, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Susan Asher",
      role: "Architect",
      company: "Asher + Slaunwhite Architects",
    },
  ],

  intro: [
    "Photographed for Asher + Slaunwhite rather than for a sale, so the brief was the building: how the stone meets the ground, how the plan turns, how the light falls through the day.",
    "The spiral stair is shot straight down, which is the only angle that shows it as the geometric object it is.",
    "Twilight on the exteriors because stone at dusk holds its colour and the windows carry warmth, where midday flattens both.",
  ],

  images: [
    image("main", "01-twilight-front.jpg", "The stone front at dusk with the windows lit and the drive curving past"),
    image("main", "02-twilight-rear.jpg", "The rear elevation at twilight, the house glowing against a violet sky"),
    image("main", "03-entrance-portico.jpg", "The stone entrance portico with a Japanese maple and clipped box either side"),
    image("main", "04-kitchen-beams.jpg", "Kitchen with a reclaimed timber beam, soapstone counters and a white island"),
    image("main", "05-great-room-stair.jpg", "Great room with a fireplace and the curved stair rising behind the seating"),
    image("main", "06-spiral-stair.jpg", "Looking straight down the spiral stair well to the hall floor far below"),
    image("main", "07-library-hidden-door.jpg", "Panelled library with a bookcase standing open as a concealed door"),
    image("main", "08-roll-top-bath.jpg", "Silver roll-top bath below a shuttered window in a blue-walled bathroom"),
    image("main", "09-primary-bedroom.jpg", "Primary bedroom in soft rose with a four-poster and curtains to the floor"),
    image("main", "10-bath-tap-detail.jpg", "Detail of the chrome telephone tap and handshower on the roll-top bath"),
  ],
};
