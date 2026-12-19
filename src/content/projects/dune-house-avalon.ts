import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/dune-house-avalon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/dune-house-avalon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/dune-house-avalon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbuwp5036o3mnpc9t9t7wn. */
export const project: Project = {
  slug: "dune-house-avalon",
  title: "A House on the Dunes — Avalon",
  description:
    "A beachfront house on the dunes at Avalon — shot at sunrise and sunset from the air, and from the rooms that all face the water.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-06-10",
      source: { system: "crm", projectId: "cmnnbuwp5036o3mnpc9t9t7wn" },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["architecture", "interior-design"],
  services: ["Architectural photography", "Twilight photography", "Aerial photography"],

  credits: [
    {
      name: "Susan Asher",
      role: "Architect",
      company: "Asher + Slaunwhite Architects",
    },
    {
      name: "Outside Interiors",
      role: "Interior Designer",
    },
  ],

  intro: [
    "The dune is directly outside and the ocean behind it, so every decision in this house is about the view. The aerials are flown at both ends of the day because the water changes colour completely between them.",
    "Inside it is shingle-style done properly: a vaulted living room, a covered porch with its own fireplace, and a primary bedroom where the first thing you see is the horizon. The lifeguard boat on the empty beach at dawn is in here because it is the one frame that says where this house is.",
  ],

  images: [
    image("main", "01-twilight-aerial.jpg", "Aerial over the house at twilight with the ocean dark beyond the dune"),
    image("main", "02-sunrise-aerial.jpg", "Sunrise aerial, the house catching first light above the dune grass"),
    image("main", "03-twilight-exterior.jpg", "The house at dusk from the street, every window lit"),
    image("main", "04-pool-terrace.jpg", "The pool and terrace with loungers, the house rising behind"),
    image("main", "05-porch-fireplace.jpg", "Covered porch with a fireplace and striped seating facing the dune"),
    image("main", "06-living-vaulted.jpg", "Living room under a vaulted white ceiling with the ocean through the windows"),
    image("main", "07-dining-ocean.jpg", "Dining table against a window wall looking straight out to the water"),
    image("main", "08-kitchen-marble.jpg", "White kitchen with a marble island and pendant lights"),
    image("main", "09-primary-ocean-view.jpg", "Primary bedroom with the ocean filling the window beside the bed"),
    image("main", "10-lifeguard-boat.jpg", "A lifeguard boat on the empty beach at dawn"),
  ],
};
