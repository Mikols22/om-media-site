import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/cedar-and-mahogany-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/cedar-and-mahogany-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/cedar-and-mahogany-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "cedar-and-mahogany-new-hope",
  title: "Cedar and Mahogany, New Hope",
  description:
    "An exterior renovation documented for the builder — mahogany doors, cedar soffits, ipe decking and cable rail against charcoal siding.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-03-27",
      source: { system: "hdphotohub", siteId: 2918064 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["architecture", "commercial"],
  services: ["Architectural photography", "Detail photography", "Construction photography"],

  credits: [
    {
      name: "Freedom General Contracting",
      role: "General Contractor",
    },
  ],

  intro: [
    "A contractor's shoot is not a listing shoot and should not look like one. Nobody is buying this house. What the builder needs is evidence of the work: the joint where the timber bracket meets the soffit, the return on the fascia, the way the cable rail hardware sits on the decking. So the set goes close and stays there — forty-odd frames outside, none in.",
    "The palette makes it difficult. Charcoal siding against warm mahogany is a six-stop problem on a bright day: expose for the wood and the siding blocks up, expose for the siding and the wood goes orange. These were shot in flat March light and balanced to keep the siding reading as a colour rather than a black hole, with the mahogany kept the red-brown it actually is rather than pushed toward amber.",
    "A few wides are there to give the details an address. Everything else is the work.",
  ],

  images: [
    image("main", "01-house.jpg", "The house in its clearing"),
    image("main", "02-entry-porch.jpg", "The entry porch and timber post"),
    image("main", "03-front-door.jpg", "The mahogany front door"),
    image("main", "04-garage-doors.jpg", "Mahogany garage doors under the overhang"),
    image("main", "05-soffit.jpg", "Cedar soffit from below"),
    image("main", "06-bracket.jpg", "Where the timber bracket meets the roof"),
    image("main", "07-fascia.jpg", "The fascia return"),
    image("main", "08-rail-hardware.jpg", "Cable rail hardware on the deck"),
    image("main", "09-deck.jpg", "The ipe deck and its posts"),
    image("main", "10-entry.jpg", "The entry vestibule from the side"),
  ],
};
