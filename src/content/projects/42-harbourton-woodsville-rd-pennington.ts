import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/42-harbourton-woodsville-rd-pennington";

function image(file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/main/${file}`, `/images/projects/42-harbourton-woodsville-rd-pennington/main/${file}`),
    alt,
    shootId: "main",
  };
}

/** Generated from project-selections/42-harbourton-woodsville-rd-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmsndoqvd0001if04zwni0iy3. */
export const project: Project = {
  slug: "42-harbourton-woodsville-rd-pennington",
  title: "42 Harbourton Woodsville Rd, Pennington",
  description:
    "A white clapboard country house on a wooded Hopewell Township lot — two fireplaces, a window wall onto the garden and a playroom in the attic.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-08-14",
      source: { system: "crm", projectId: "cmsndoqvd0001if04zwni0iy3" },
    },
  ],

  address: "42 Harbourton Woodsville Rd, Pennington, NJ",
  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "Dormers, a stone chimney and white clapboard, set well back on a wooded lot. The house has grown over time and the photographs follow that — the older rooms at the front, the big glazed addition across the back.",
    "That addition is the best thing here: a living room with a window wall onto the garden, so the room changes colour through the day. We shot it mid-morning when the light is still coming through the trees rather than over them.",
    "A full-house selection rather than a highlight reel — the gym, the nursery and the attic playroom are in it too, because on a family house those are the rooms buyers are counting.",
  ],

  images: [
    image("01-rear-lawn.jpg", "The rear elevation across the lawn, dormers along the roof and planting to the terrace"),
    image("02-front-chimney.jpg", "The front of the house with the stone chimney breast and the drive sweeping past"),
    image("03-dining-room.jpg", "Dining room with a wooden table, white chairs and a pendant above"),
    image("04-dining-to-sunroom.jpg", "The dining room looking through to the sunroom and its arched windows"),
    image("05-family-stone-fireplace.jpg", "Family room with a stone fireplace under a beamed ceiling and blue walls"),
    image("06-living-window-wall.jpg", "Living room with a wall of windows onto the garden and seating facing in"),
    image("07-living-brick-fireplace.jpg", "The same room from the other end, brick fireplace and armchairs by the window"),
    image("08-kitchen-teal-island.jpg", "Cherry kitchen with a teal-tiled island, stools along one side"),
    image("09-kitchen-brick.jpg", "The kitchen from the far end with exposed brick beside the range"),
    image("10-home-gym.jpg", "Home gym with a treadmill and bike in front of windows on two walls"),
    image("11-bath-skylight.jpg", "Bath with a corner tub under a skylight and a timber vanity run"),
    image("12-primary-bedroom.jpg", "Primary bedroom under a vaulted ceiling with windows on three sides"),
    image("13-nursery.jpg", "Nursery with a cot against pale blue walls and a window to the garden"),
    image("14-bedroom-office.jpg", "Bedroom in use as an office, desk under a bank of windows"),
    image("15-attic-playroom.jpg", "Attic playroom under the sloped ceiling with a train table and floor cushions"),
    image("16-drive-garages.jpg", "The drive with the garage doors and the dormered roofline above"),
    image("17-house-from-lawn.jpg", "The house seen across the mown lawn from the edge of the trees"),
    image("18-fire-pit.jpg", "Fire-pit seating area on the lawn beside ornamental grasses"),
  ],
};
