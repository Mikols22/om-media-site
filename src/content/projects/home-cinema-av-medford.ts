import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/home-cinema-av-medford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/home-cinema-av-medford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/home-cinema-av-medford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbv5wv03mp3mnpsbtildxh. */
export const project: Project = {
  slug: "home-cinema-av-medford",
  title: "Home Cinema & AV Integration — Medford",
  description:
    "A smart-home and cinema installation photographed for the integrator — tiered seating, a bar wall of screens, and the switch plate shot as carefully as the room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-08-08",
      source: { system: "crm", projectId: "cmnnbv5wv03mp3mnpsbtildxh" },
    },
  ],

  locality: "Medford, NJ",

  industries: ["commercial"],
  services: ["Interior photography", "Detail photography"],


  intro: [
    "An integrator's portfolio shoot. The work is mostly invisible by design, so the photographs have to find it: the keypad on the wall, the trim on a recessed downlight, the way a television disappears into timber panelling.",
    "The cinema is the set piece — tiered recliners, acoustic panels and a screen wall — and it is photographed with the lights up and the screen live, because a dark room photographs as a dark room.",
  ],

  images: [
    image("main", "01-cinema-tiered.jpg", "Home cinema with tiered recliner seating and lit cove detail"),
    image("main", "02-cinema-screen.jpg", "The cinema from the back row with the screen live"),
    image("main", "03-bar-screens.jpg", "Bar with stools below a wall of mounted screens"),
    image("main", "04-living-two-storey.jpg", "Two-storey living room with a cascading chandelier and fireplace"),
    image("main", "05-chandelier-stair.jpg", "The cascading chandelier hanging the full height of the stair"),
    image("main", "06-media-wall-timber.jpg", "Media wall in timber panelling with a fireplace below the screen"),
    image("main", "07-tv-walnut-surround.jpg", "Television set into a walnut surround above the fireplace"),
    image("main", "08-primary-bath.jpg", "Primary bath with a freestanding tub between twin showers"),
    image("main", "09-dressing-room.jpg", "Fitted dressing room in timber with shelving to the ceiling"),
    image("main", "10-downlight-detail.jpg", "Close detail of a square recessed downlight in a dark ceiling"),
  ],
};
