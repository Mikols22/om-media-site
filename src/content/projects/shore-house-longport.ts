import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-longport";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-longport/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-longport.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "shore-house-longport",
  title: "A Shore House in Longport",
  description:
    "An interiors shoot a block from the beach in Longport — navy and brass, palm paper, a capiz chandelier, and lobsters on the powder room wall.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-03-24",
      source: { system: "hdphotohub", siteId: 2908280 },
    },
  ],

  locality: "Longport, NJ",

  industries: ["interior-design", "real-estate"],
  services: ["Interior photography", "Detail photography", "Architectural photography", "Aerial photography"],

  credits: [
    {
      name: "Outside Interiors",
      role: "Interior Designer",
    },
  ],

  intro: [
    "This is a designer's shoot, not an agent's, and the two want opposite things. An agent wants the room. A designer wants the decision — the brass inlay on a navy drawer, the way the blue tile runs up behind the shower fittings, the lobster paper nobody will notice from the doorway.",
    "So the room frames are there to orient you and the rest of the set is close. Those details are what gets specified again on the next job, and they are the frames that end up on a design firm's own site rather than in a listing.",
    "The house is a block from the water, which the aerial says in one frame and the interiors say in their palette — everything in it is some version of blue.",
  ],

  images: [
    image("main", "01-exterior.jpg", "The house from the street"),
    image("main", "02-living-room.jpg", "The living room, in sand and off-white"),
    image("main", "03-kitchen.jpg", "The kitchen and its island seating"),
    image("main", "04-bar.jpg", "The navy bar and its glazed cabinets"),
    image("main", "05-cabinetry-detail.jpg", "Brass inlay on navy cabinetry"),
    image("main", "06-shower-tile.jpg", "Blue tile and brass fittings in the shower"),
    image("main", "07-chandelier.jpg", "The capiz chandelier under the vaulted ceiling"),
    image("main", "08-palm-paper.jpg", "A sculptural light against the palm wallpaper"),
    image("main", "09-window-seat.jpg", "The window seat under the arched window"),
    image("main", "10-aerial-beach.jpg", "Longport and the beach from the air"),
  ],
};
