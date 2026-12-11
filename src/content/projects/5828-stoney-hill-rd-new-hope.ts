import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5828-stoney-hill-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5828-stoney-hill-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5828-stoney-hill-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo7q5ror0001l1047988aru7. */
export const project: Project = {
  slug: "5828-stoney-hill-rd-new-hope",
  title: "5828 Stoney Hill Rd, New Hope",
  description:
    "A modern barn estate above New Hope — a glasshouse dining hall, a concrete living room three storeys high, a pool and a tennis court.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-15",
      source: { system: "crm", projectId: "cmo7q5ror0001l1047988aru7" },
    },
  ],

  address: "5828 Stoney Hill Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Twilight photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "Black timber and white render, steel-framed glazing from floor to ridge, and a plan that opens out across a long meadow. We shot the exteriors at sunset because that is when the glass stops being a mirror and starts showing you the rooms behind it.",
    "The glasshouse is the piece nobody else has. A full Victorian-style span, planted out and furnished as a dining hall, and it photographs completely differently by day and lit after dark — so both are here.",
    "Inside, a double-height living room in board-marked concrete with one red sofa doing all the work. One hundred and twenty-four frames were taken; these are the ten that explain the place.",
  ],

  images: [
    image("main", "01-sunset-across-pond.jpg", "The house at sunset seen across the pond, the glazing warm against the treeline"),
    image("main", "02-twilight-elevation.jpg", "The long elevation lit at dusk, black timber against a violet sky"),
    image("main", "03-concrete-living-room.jpg", "Double-height living room in board-marked concrete with steel glazing and a red sofa"),
    image("main", "04-glasshouse-dining.jpg", "The glasshouse laid for dinner under its full span of glazing bars"),
    image("main", "05-glasshouse-night.jpg", "The glasshouse lit after dark, planting dense around the table"),
    image("main", "06-glasshouse-interior.jpg", "Inside the glasshouse, seating among the planting under the ridge"),
    image("main", "07-pool.jpg", "The pool set into the lawn with the house beyond"),
    image("main", "08-tennis-court.jpg", "The tennis court cut into the meadow against the treeline"),
    image("main", "09-kitchen-steel.jpg", "Kitchen with a dark island below steel-framed windows"),
    image("main", "10-conservatory-fireplace.jpg", "The conservatory with a fireplace at one end and a long table down its centre"),
  ],
};
