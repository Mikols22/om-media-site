import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/flourtown-kitchen-total-pro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/flourtown-kitchen-total-pro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/flourtown-kitchen-total-pro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbt94u00it3mnpj2uggj6c. */
export const project: Project = {
  slug: "flourtown-kitchen-total-pro",
  title: "Flourtown Kitchen & Sunroom — Total Pro Contracting",
  description:
    "A kitchen and sunroom renovation in Flourtown, photographed for the contractor — dark cabinetry, brass fittings and a plaster hood.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-09-25",
      source: { system: "crm", projectId: "cmnnbt94u00it3mnpj2uggj6c" },
    },
  ],

  locality: "Flourtown, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Total Pro Contracting",
      role: "General Contractor",
    },
  ],

  intro: [
    "A renovation portfolio shoot rather than a listing. The client is the contractor, so the brief is different: the work has to be legible, and the finishes have to hold up at close range.",
    "The kitchen is dark stained cabinetry against white tile, with a plaster hood, brass sconces and a brass bridge tap over a honed stone counter. Half these frames are shot tight — the tap, the hood return, the cabinet door, the ceiling fitting — because those are the ones that go in a bid presentation.",
    "The sunroom at the end of the house is the other half of the job: white beadboard, new glazing on three sides, and a room that didn't previously exist in any useful form.",
  ],

  images: [
    image("main", "01-dining-to-garden.jpg", "Dining table under a brass linear chandelier with glazed doors to the garden"),
    image("main", "02-dining-wide.jpg", "The dining room from the far side, windows on two walls and the kitchen beyond"),
    image("main", "03-kitchen-range.jpg", "Dark stained kitchen cabinetry with a plaster hood over a stainless range"),
    image("main", "04-plaster-hood.jpg", "The plaster hood and brass sconce above the cooktop and stone splashback"),
    image("main", "05-hood-return.jpg", "The hood return against the stone counter with brass hardware on the drawers"),
    image("main", "06-brass-tap.jpg", "Brass bridge tap and pot filler over a honed stone counter"),
    image("main", "07-chandelier-detail.jpg", "Brass chandelier with white shades against a curved plaster arch"),
    image("main", "08-counter-detail.jpg", "Detail of the dark cabinetry meeting the stone counter beneath the hood"),
    image("main", "09-cabinet-doors.jpg", "Painted cabinet doors with slim pulls, photographed square to the face"),
    image("main", "10-ceiling-fitting.jpg", "Black and brass ceiling fitting photographed from directly below"),
    image("main", "11-sunroom.jpg", "Sunroom in white beadboard with sofas along two walls and glazing all round"),
    image("main", "12-sunroom-wide.jpg", "The sunroom from the far end, ceiling fan above and windows on three sides"),
  ],
};
