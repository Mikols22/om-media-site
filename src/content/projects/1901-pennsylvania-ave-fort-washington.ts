import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1901-pennsylvania-ave-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1901-pennsylvania-ave-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1901-pennsylvania-ave-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbw6wv04xn3mnp9ug8gtq8. */
export const project: Project = {
  slug: "1901-pennsylvania-ave-fort-washington",
  title: "1901 Pennsylvania Ave, Fort Washington",
  description:
    "A stone manor in Fort Washington — twilight exteriors, a spiral stair shot from above, and a library with a door hidden in the bookcase.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-06-05",
      source: { system: "crm", projectId: "cmnnbw6wv04xn3mnp9ug8gtq8" },
    },
  ],

  address: "1901 Pennsylvania Ave, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Twilight photography"],

  credits: [
    {
      name: "Susan Asher",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Fieldstone and white trim under a slate roof, with a portico and a Japanese maple at the door. We shot the exteriors twice, once at dusk and once in full summer, because the stone reads as two different buildings depending on the light.",
    "The stair is the thing. It winds the full height of the house and the only way to photograph it honestly is from directly above, looking down the well — a frame that takes a while to set up and about a second to understand.",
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
