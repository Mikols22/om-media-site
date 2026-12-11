import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/11-viburnum-ct-trenton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/11-viburnum-ct-trenton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/11-viburnum-ct-trenton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmux36sjj0001jq04yqdauuzy. */
export const project: Project = {
  slug: "11-viburnum-ct-trenton",
  title: "11 Viburnum Ct, Trenton",
  description:
    "A renovated townhouse backing onto woodland — white kitchen, rattan pendants and a brick fireplace painted black.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-10-07",
      source: { system: "crm", projectId: "cmux36sjj0001jq04yqdauuzy" },
    },
  ],

  address: "11 Viburnum Ct, Trenton, NJ",
  locality: "Trenton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca",
      role: "Listing Agent",
      company: "Coldwell Banker Hearthside",
    },
  ],

  intro: [
    "Renovated and empty. White cabinetry, oak floors, rattan pendants over the dining end, and a brick fireplace painted out in black, which is the one decision that gives the room its weight.",
    "Woodland directly behind, which on a townhouse is worth a frame of its own.",
  ],

  images: [
    image("main", "01-townhouse-front.jpg", "The brick townhouse from the front"),
    image("main", "02-townhouse-side.jpg", "The house from the side"),
    image("main", "03-white-kitchen.jpg", "White kitchen with stainless appliances"),
    image("main", "04-farmhouse-sink.jpg", "The farmhouse sink below rattan pendants"),
    image("main", "05-dining-rattan.jpg", "The dining end under its rattan pendant"),
    image("main", "06-black-brick-fireplace.jpg", "The brick fireplace painted black"),
    image("main", "07-living-french-doors.jpg", "Living room with the fireplace and french doors"),
    image("main", "08-sliding-doors.jpg", "The room with sliding doors to the garden"),
    image("main", "09-rear-patio.jpg", "The rear patio"),
    image("main", "10-woodland.jpg", "The woodland directly behind the property"),
  ],
};
