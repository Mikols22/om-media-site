import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/wyndmoor-bathrooms-rolf-schroeder";

function image(file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/main/${file}`, `/images/projects/wyndmoor-bathrooms-rolf-schroeder/main/${file}`),
    alt,
    shootId: "main",
  };
}

/** Generated from project-selections/wyndmoor-bathrooms-rolf-schroeder.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmwfh2sr90003l508ijnj6u3o. */
export const project: Project = {
  slug: "wyndmoor-bathrooms-rolf-schroeder",
  title: "Two Bathrooms, Wyndmoor — Rolf Schroeder GC",
  description:
    "Two bathrooms in a Wyndmoor house, photographed for the contractor — fluted cabinetry, soapstone, patterned cement tile and unlacquered brass.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-11-16",
      source: { system: "crm", projectId: "cmwfh2sr90003l508ijnj6u3o" },
    },
  ],

  locality: "Wyndmoor, PA",

  industries: ["interior-design", "commercial"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Rolf Schroeder GC",
      role: "General Contractor",
    },
  ],

  intro: [
    "A contractor's record of two finished bathrooms, shot for Rolf Schroeder GC rather than for a listing.",
    "The work is in the detail, so that is what we photographed: fluted cabinet fronts in a soft blue, black soapstone with a hand-eased edge, unlacquered brass fittings, and the join where white hex mosaic meets a dark band and then patterned cement tile.",
    "No wide establishing shots of the house. For a trade client the question is how the finishes meet each other, and a frame that answers it is worth more than one that shows the room.",
  ],

  images: [
    image("01-blue-vanity-shower.jpg", "Pale blue double vanity with twin mirrors, the glazed shower and tub beyond"),
    image("02-vanity-straight-on.jpg", "The blue vanity straight on, two framed mirrors and wall sconces above"),
    image("03-hex-floor-inset.jpg", "Grey and white hexagonal mosaic shower floor with a dark patterned inset tile"),
    image("04-bathroom-wide.jpg", "Wide view of the bathroom, blue vanity to one side and the glazed shower under a stained-glass window"),
    image("05-soapstone-vanity.jpg", "Fluted blue vanity with a black soapstone top and brass taps, patterned cement floor below"),
    image("06-double-vanity-brass.jpg", "Fluted double vanity in blue with black stone, brass fittings and twin mirrors"),
    image("07-fluted-fronts.jpg", "Close view of the fluted cabinet fronts and brass drawer pulls above the patterned floor"),
    image("08-soapstone-edge.jpg", "The eased corner of the black soapstone top, brass pull below and cement tile beneath"),
    image("09-brass-rain-head.jpg", "Unlacquered brass rain head, hand shower and controls against white tile"),
    image("10-shower-column.jpg", "Brass shower column and hand shower with corner shelves on white stacked tile"),
    image("11-linear-drain.jpg", "Shower floor where hexagonal mosaic meets a linear drain at the white tiled wall"),
    image("12-tile-transition.jpg", "The tile transition: white hex, a black stone band, then blue patterned cement tile"),
    image("13-cement-tile.jpg", "Blue and white patterned cement tile filling the frame"),
    image("14-ribbed-sconce.jpg", "Black gooseneck sconce with a ribbed glass shade above the mirror"),
  ],
};
