import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/gemmi-deck-and-porch-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/gemmi-deck-and-porch-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/gemmi-deck-and-porch-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbv9rh03sb3mnpxwl6ct1h. */
export const project: Project = {
  slug: "gemmi-deck-and-porch-yardley",
  title: "Deck & Covered Porch — Gemmi Construction",
  description:
    "A deck, pergola and covered porch build in Yardley, photographed for the builder — cable rail, column detail and the spaces in use.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2023-12-12",
      source: { system: "crm", projectId: "cmnnbv9rh03sb3mnpxwl6ct1h" },
    },
  ],

  locality: "Yardley, PA",

  industries: ["commercial"],
  services: ["Exterior photography", "Detail photography"],

  credits: [
    {
      name: "Gemmi Construction",
      role: "Builder",
    },
  ],

  intro: [
    "Photographed for the contractor, not for a listing, so the brief is the workmanship: how the cable rail meets the post, how the decking board is finished at the edge, how the pergola sits against the house.",
    "The other half of the job is showing the spaces as rooms. A deck photographed empty is a surface; photographed with the furniture out and the planting grown in, it is somewhere you would sit.",
  ],

  images: [
    image("main", "01-covered-porch.jpg", "Covered porch with seating, a ceiling fan and lanterns either side of the door"),
    image("main", "02-deck-sectional.jpg", "Timber deck with a sectional and low table under the trees"),
    image("main", "03-porch-seating.jpg", "Porch seating with cushions and clipped topiary in planters"),
    image("main", "04-pergola-deck.jpg", "A pergola over the deck with planting banked below"),
    image("main", "05-two-storey-porch.jpg", "Two-storey porch with white columns and cable railing"),
    image("main", "06-pergola-lawn.jpg", "A freestanding pergola on the lawn beside the clipped hedge"),
    image("main", "07-bar-table.jpg", "Bar-height table and stools on the deck with a planted centrepiece"),
    image("main", "08-deck-to-house.jpg", "Looking along the deck to the house with seating in the foreground"),
    image("main", "09-cable-rail-detail.jpg", "Detail of the stainless cable rail against summer greenery"),
    image("main", "10-post-detail.jpg", "Detail of the rail meeting the column against the siding"),
  ],
};
