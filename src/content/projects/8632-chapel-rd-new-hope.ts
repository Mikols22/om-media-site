import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8632-chapel-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8632-chapel-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8632-chapel-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmsp35eta0001i5040nd2b7ef. */
export const project: Project = {
  slug: "8632-chapel-rd-new-hope",
  title: "8632 Chapel Rd, New Hope",
  description:
    "A New Hope house built around its back garden — a two-storey great room, a walnut kitchen and a pool terrace with its own outdoor kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-05",
      source: { system: "crm", projectId: "cmsp35eta0001i5040nd2b7ef" },
    },
  ],

  address: "8632 Chapel Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
      company: "Addison Wolfe Real Estate",
    },
  ],

  intro: [
    "The front is a long cedar-shingled elevation with a cupola and a deep porch. The back is where the money went: a pool, a paved terrace and a built-in outdoor kitchen, all facing a lawn that runs to the treeline.",
    "Inside, the great room goes up two storeys to a stone chimney breast, and the kitchen is walnut and marble with a window wall onto the same garden. Photographed in early October, which is the one week the light comes in low enough to reach the back of those rooms.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "The cedar-shingled front elevation with a cupola and a deep covered porch"),
    image("main", "02-pool-terrace.jpg", "The pool and paved terrace with the rear elevation rising behind"),
    image("main", "03-kitchen-walnut.jpg", "Kitchen with a walnut island, marble counters and a window wall to the garden"),
    image("main", "04-great-room.jpg", "Two-storey great room with a stone chimney breast and seating below"),
    image("main", "05-stone-fireplace.jpg", "Stone fireplace with a timber mantel and a lit fire, windows either side"),
    image("main", "06-primary-bedroom.jpg", "Primary bedroom with windows on two walls and a tray ceiling"),
    image("main", "07-primary-bath.jpg", "Primary bath with twin vessel basins on a walnut vanity and a glazed shower"),
    image("main", "08-walk-in-closet.jpg", "Fitted walnut walk-in closet with hanging rails and open shelving"),
    image("main", "09-outdoor-kitchen.jpg", "Built-in outdoor kitchen with a grill and stone counter beside the pool"),
    image("main", "10-curved-office.jpg", "Office in a curved bay with built-in cabinetry and windows all round"),
  ],
};
