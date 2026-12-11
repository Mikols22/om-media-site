import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bath-and-kitchen-allentown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bath-and-kitchen-allentown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bath-and-kitchen-allentown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtfic00tb3mnp362ty9ku. */
export const project: Project = {
  slug: "bath-and-kitchen-allentown",
  title: "Bath & Kitchen Renovation — Total Pro Contracting",
  description:
    "A marble bathroom and kitchen in Allentown, photographed finished and mid-build — including the crew cutting trim outside in the snow.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-01-14",
      source: { system: "crm", projectId: "cmnnbtfic00tb3mnp362ty9ku" },
    },
  ],

  locality: "Allentown, PA",

  industries: ["commercial"],
  services: ["Construction photography", "Interior photography"],

  credits: [
    {
      name: "Total Pro Contracting",
      role: "General Contractor",
    },
  ],

  intro: [
    "The finished rooms are a marble bathroom with a freestanding tub and matte black fittings, and a kitchen with a plaster hood over dark cabinetry.",
    "The other half is the job itself: walls stripped back, trim being fitted, and two of the crew cutting on sawhorses in the car park in February. Contractors work in that weather and almost never have a photograph of it.",
  ],

  images: [
    image("main", "01-bath-finished.jpg", "The finished bathroom with a freestanding tub against marble"),
    image("main", "02-tub-and-shower.jpg", "The tub beside the walk-in shower in full marble"),
    image("main", "03-double-vanity.jpg", "Double vanity with black framed mirrors and matte black taps"),
    image("main", "04-marble-shower.jpg", "Marble shower with matte black fittings and a recessed niche"),
    image("main", "05-kitchen-hood.jpg", "Kitchen with a plaster hood over dark stained cabinetry"),
    image("main", "06-kitchen-range-wall.jpg", "The kitchen range wall with cabinetry either side"),
    image("main", "07-stripped-room.jpg", "A room stripped back to bare walls mid-renovation"),
    image("main", "08-crew-working.jpg", "Two of the crew working in the half-finished rooms"),
    image("main", "09-cutting-in-snow.jpg", "Cutting trim on sawhorses outside in the snow"),
    image("main", "10-before-room.jpg", "The room before: old carpet, vertical blinds and bare walls"),
  ],
};
