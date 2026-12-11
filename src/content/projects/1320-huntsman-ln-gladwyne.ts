import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1320-huntsman-ln-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1320-huntsman-ln-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1320-huntsman-ln-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo3aipf20001jp04awh62q2e. */
export const project: Project = {
  slug: "1320-huntsman-ln-gladwyne",
  title: "1320 Huntsman Ln, Gladwyne",
  description:
    "A Main Line estate whose gardens are the listing — a parterre shot from directly overhead, a grass tennis court and a stone grotto over the pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-11",
      source: { system: "crm", projectId: "cmo3aipf20001jp04awh62q2e" },
    },
  ],

  address: "1320 Huntsman Ln, Gladwyne, PA",
  locality: "Gladwyne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Some properties are sold on the house. This one is sold on what surrounds it: a formal parterre, pleached allées, a reflecting pool on an axis, a grass tennis court and a stone grotto built over a swimming pool.",
    "The parterre only makes sense from straight above. From the ground it is hedges; from a hundred feet up it is a pattern, and that frame leads the page for a reason.",
    "Shot in May, when the beds are at full colour and the pleached limes have leafed out but not closed up.",
  ],

  images: [
    image("main", "01-parterre-overhead.jpg", "The parterre garden from directly overhead, beds laid out in a formal pattern"),
    image("main", "02-aerial-estate.jpg", "Aerial over the gardens, pool and tennis court with the house among them"),
    image("main", "03-house-portico.jpg", "The white house front with its portico behind clipped planting"),
    image("main", "04-house-across-lawn.jpg", "The house across the lawn beyond a stone fountain"),
    image("main", "05-flower-beds.jpg", "Formal flower beds in full colour behind a clipped hedge"),
    image("main", "06-reflecting-pool.jpg", "The long reflecting pool running to stone steps and an urn"),
    image("main", "07-grotto-pool.jpg", "Stone grotto arches running the length of the covered pool"),
    image("main", "08-conservatory-ribs.jpg", "Conservatory ceiling of radiating timber ribs above a round sofa"),
    image("main", "09-pleached-allee.jpg", "An allée of pleached trees over a paved walk"),
    image("main", "10-tennis-court.jpg", "The grass tennis court enclosed by tall hedging"),
  ],
};
