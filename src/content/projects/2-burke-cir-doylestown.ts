import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-burke-cir-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-burke-cir-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-burke-cir-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmu2qh8qh0003gm0a0bofsg8c. */
export const project: Project = {
  slug: "2-burke-cir-doylestown",
  title: "2 Burke Cir, Doylestown",
  description:
    "A Doylestown colonial shot at dusk and through the house — a two-storey entry, a grey kitchen built for a crowd, and a covered porch with its own fireplace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-25",
      source: { system: "crm", projectId: "cmu2qh8qh0003gm0a0bofsg8c" },
    },
  ],

  address: "2 Burke Cir, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Twilight photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
      company: "Laurie Dau Team",
    },
  ],

  intro: [
    "The twilight frame leads for a reason: the fire pit lit on the front lawn, the windows warm, and the whole elevation sitting in that ten-minute window when the sky still has colour in it.",
    "Inside it is a well-kept family colonial — a two-storey entry under a Palladian window, a dining room in soft blue, and a kitchen with an island long enough to seat five and a coffee bar built into the run beside it.",
    "The back of the house is where the owners clearly live: a vaulted family room with a corner fireplace, a bar on the lower level, and a covered porch with a stone fireplace and a television for the autumn.",
  ],

  images: [
    image("main", "01-twilight-front.jpg", "The front of the house at dusk, fire pit lit on the lawn and the windows glowing"),
    image("main", "02-entry-hall.jpg", "Two-storey entrance hall with a black-railed stair and the front door standing open"),
    image("main", "03-entry-palladian.jpg", "The entry from the landing, Palladian window above and wainscot running the hall"),
    image("main", "04-office-blue.jpg", "Office with a navy accent wall, metal-framed desk and shelving beside the window"),
    image("main", "05-powder-sage.jpg", "Sage-green powder room with a pedestal basin, sconces and framed prints"),
    image("main", "06-dining-room.jpg", "Dining room in pale blue with upholstered chairs under a candle chandelier"),
    image("main", "07-kitchen-island.jpg", "Grey kitchen with a long island, pendant lights and stools along one side"),
    image("main", "08-coffee-bar.jpg", "Coffee bar built into the cabinetry run with open timber shelves above"),
    image("main", "09-kitchen-second.jpg", "The kitchen from the far end, counters running to the cooktop wall"),
    image("main", "10-kitchen-wide.jpg", "Wide view of the kitchen and island with the family room beyond"),
    image("main", "11-family-vaulted.jpg", "Vaulted family room with a corner fireplace and doors to the garden"),
    image("main", "12-sitting-room.jpg", "Sitting area with a tufted ottoman and windows onto the lawn, kitchen beyond"),
    image("main", "13-lower-bar.jpg", "Lower-level bar with a timber counter, stools and a navy backbar wall"),
    image("main", "14-primary-bedroom.jpg", "Primary bedroom with a sliding barn door through to the bath"),
    image("main", "15-bedroom-second.jpg", "Bedroom with a wall-mounted television, sofa and shelving under the window"),
    image("main", "16-bath-sage.jpg", "Bath with sage-green cabinetry, a double vanity and a built-in tub"),
    image("main", "17-bedroom-third.jpg", "Bedroom with green curtains and a low upholstered headboard"),
    image("main", "18-living-from-above.jpg", "The family room seen from the landing above, sofas around a low table"),
    image("main", "19-mudroom-lockers.jpg", "Mudroom with built-in lockers, timber shelves and hooks along the wall"),
    image("main", "20-cooktop-detail.jpg", "Detail of the cooktop and patterned tile splashback with a brass tap beyond"),
    image("main", "21-covered-porch.jpg", "Covered porch with a stone fireplace, curved sectional and a view to the lawn"),
  ],
};
