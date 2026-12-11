import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/timber-pavilion-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/timber-pavilion-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/timber-pavilion-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtl0801233mnpzb122dp3. */
export const project: Project = {
  slug: "timber-pavilion-perkasie",
  title: "Timber Pavilion — Total Pro Contracting",
  description:
    "A cedar pavilion over a deck in Perkasie, photographed for the builder — the frame, the roof and the mitred decking.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-11-13",
      source: { system: "crm", projectId: "cmnnbtl0801233mnpzb122dp3" },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["commercial"],
  services: ["Exterior photography", "Detail photography"],

  credits: [
    {
      name: "Total Pro Contracting",
      role: "General Contractor",
    },
  ],

  intro: [
    "Photographed for the contractor in November, which is the right month for this: the leaves are down, so the frame reads clearly against the sky instead of disappearing into a hedge.",
    "The structure is the subject. Four frames are of the trusses alone, shot from below, because the joinery is the part a client is actually buying.",
    "The mitred decking corner at the end is the detail that separates a good deck from a cheap one.",
  ],

  images: [
    image("main", "01-pavilion-garden.jpg", "The pavilion over the deck seen from the garden"),
    image("main", "02-pavilion-seating.jpg", "The pavilion with seating and the hot tub beneath"),
    image("main", "03-pavilion-side.jpg", "The pavilion from the side, standing-seam roof above"),
    image("main", "04-pavilion-interior.jpg", "Looking out from under the pavilion across the garden"),
    image("main", "05-cedar-trusses.jpg", "The cedar trusses and ceiling fan from below"),
    image("main", "06-post-beam.jpg", "The post and beam junction seen from below"),
    image("main", "07-truss-sky.jpg", "A truss against the open sky"),
    image("main", "08-king-post.jpg", "The king post truss detail"),
    image("main", "09-mitred-decking.jpg", "A mitred corner in the decking boards"),
    image("main", "10-pavilion-from-house.jpg", "The pavilion seen from the house"),
  ],
};
