import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-build-princeton-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-build-princeton-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-build-princeton-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtplw019i3mnpxn34npg4. */
export const project: Project = {
  slug: "new-build-princeton-zaveta",
  title: "A New House — Princeton",
  description:
    "A large new house in Princeton photographed for the builder, before the interiors went in — elevations, stonework and the detail that shows the standard.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-05-13",
      source: { system: "crm", projectId: "cmnnbtplw019i3mnpxn34npg4" },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Aerial photography", "Detail photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Photographed for the builder rather than for a sale, at the point where the shell and the exterior detail are finished and the interiors are not.",
    "That is a useful moment to shoot. The cast stone, the balustrades, the ironwork and the roofing are all visible and none of it is yet hidden behind furniture or planting.",
    "Half the frames are close: the cornice return, the slate course, the door ironwork. Those are what a builder shows a client who is choosing between firms.",
  ],

  images: [
    image("main", "01-aerial.jpg", "Aerial of the new house and its grounds"),
    image("main", "02-front-elevation.jpg", "The front elevation across the motor court"),
    image("main", "03-aerial-grounds.jpg", "Aerial over the house and the land around it"),
    image("main", "04-arched-entrance.jpg", "The arched entrance with its cast stone surround"),
    image("main", "05-iron-door.jpg", "The wrought-iron and glass front door"),
    image("main", "06-exterior-stair.jpg", "The curved exterior stair and its balustrade"),
    image("main", "07-cornice-detail.jpg", "Cornice and balustrade detail against the sky"),
    image("main", "08-slate-roof.jpg", "Detail of the slate roof and its courses"),
    image("main", "09-garage-wing.jpg", "The garage wing and motor court"),
    image("main", "10-builder-sign.jpg", "The builder's sign at the roadside"),
  ],
};
