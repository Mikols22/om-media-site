import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-frame-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-frame-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-frame-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbv8bw03q93mnprrlsg9mc. */
export const project: Project = {
  slug: "a-frame-pipersville",
  title: "An A-Frame on River Road",
  description:
    "A new kitchen inside an A-frame — white cabinetry set under stained timber rafters, with the glazed gable doing the lighting.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-01-24",
      source: { system: "crm", projectId: "cmnnbv8bw03q93mnprrlsg9mc" },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Architectural photography"],

  credits: [
    {
      name: "Cody Jones",
      role: "Client",
    },
  ],

  intro: [
    "An A-frame is a hard room to photograph. Every wall is a diagonal, so there is almost no vertical to square the camera against, and the glazed gable blows out if you expose for the timber.",
    "The answer here was to shoot into the gable rather than away from it and let the rafters frame the kitchen. The new work is deliberately plain — white, simple, low — so the roof structure stays the thing you look at.",
  ],

  images: [
    image("main", "01-kitchen-gable-wide.jpg", "The kitchen and living space below the A-frame rafters and glazed gable"),
    image("main", "02-living-green-sofa.jpg", "A green velvet sofa in the living space with the window wall behind"),
    image("main", "03-seating-gable.jpg", "Seating below the glazed gable with timber rafters overhead"),
    image("main", "04-island-stools.jpg", "The white kitchen island with timber stools beneath the rafters"),
    image("main", "05-kitchen-range.jpg", "The kitchen run with the range and refrigerator against white"),
    image("main", "06-kitchen-wide.jpg", "The kitchen wide, stools along the island and light from the gable"),
    image("main", "07-living-timber.jpg", "The living space with the timber structure framing the view out"),
    image("main", "08-frame-joinery.jpg", "Detail of the A-frame joinery where the rafters meet"),
    image("main", "09-lights-rafters.jpg", "Pendant lights hanging in a row against the stained rafters"),
    image("main", "10-second-living.jpg", "A second living room with a fireplace and white walls"),
  ],
};
