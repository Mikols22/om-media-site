import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1121-deer-run-rd-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1121-deer-run-rd-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1121-deer-run-rd-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmt2zwzxt0001jl04thxwxke9. */
export const project: Project = {
  slug: "1121-deer-run-rd-ottsville",
  title: "1121 Deer Run Rd, Ottsville",
  description:
    "A nineteenth-century Bucks County farmhouse taken back to the studs and finished in white — photographed empty, with a red standing-seam roof and a two-storey porch.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-02",
      source: { system: "crm", projectId: "cmt2zwzxt0001jl04thxwxke9" },
    },
  ],

  address: "1121 Deer Run Rd, Ottsville, PA",
  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
      company: "Class-Harlan Real Estate",
    },
  ],

  intro: [
    "A gut renovation, finished and not yet lived in. Stucco over stone, a new red standing-seam roof, and a two-storey porch across the front.",
    "Photographing an empty house is a different job. There is no furniture to carry the frame, so the architecture has to: the stair, the window reveals, the way the floorboards run, the line where the new white plaster meets the old stone end wall.",
    "Three bedrooms in seventeen hundred square feet. The exteriors are from three sides so the stone gable and the porch both read properly.",
  ],

  images: [
    image("main", "01-front-red-roof.jpg", "Stucco farmhouse with a red standing-seam roof and black shutters on an open lawn"),
    image("main", "02-entry.jpg", "Entrance with a glazed door, new oak floors and the stair rising beyond"),
    image("main", "03-stair.jpg", "New timber stair with a white rail, kitchen cabinetry visible to the right"),
    image("main", "04-kitchen-white.jpg", "White kitchen with stone counters, a brass tap and a window above the sink"),
    image("main", "05-kitchen-island.jpg", "Kitchen with a black island under pendant lights and white cabinetry behind"),
    image("main", "06-living-room-empty.jpg", "Empty living room with wide oak boards and windows on two walls"),
    image("main", "07-room-empty-doors.jpg", "Empty room with panelled doors, white walls and light from the window"),
    image("main", "08-bath-marble.jpg", "Bath with a marble-tiled shower surround and a walnut vanity with an arched mirror"),
    image("main", "09-room-empty-wide.jpg", "Empty room with a sloped ceiling and windows at both ends"),
    image("main", "10-porch-upper.jpg", "The upper level of the two-storey porch looking out over the fields"),
    image("main", "11-exterior-porch.jpg", "The front of the house with the two-storey porch and red roof against the sky"),
    image("main", "12-exterior-stone-gable.jpg", "The stone end wall and gable with the porch running along the front"),
  ],
};
