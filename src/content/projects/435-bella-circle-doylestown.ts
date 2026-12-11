import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/435-bella-circle-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/435-bella-circle-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/435-bella-circle-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmrdkztl30001jo04vdiqf11k. */
export const project: Project = {
  slug: "435-bella-circle-doylestown",
  title: "435 Bella Circle, Doylestown",
  description:
    "A cape on open ground in Doylestown, staged and shot through a clear July morning.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-07-20",
      source: { system: "crm", projectId: "cmrdkztl30001jo04vdiqf11k" },
    },
  ],

  address: "435 Bella Circle, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
      company: "eXp — Sarah Peters Team",
    },
  ],

  intro: [
    "A long cape elevation set well back on open lawn, with a detached garage and mature planting.",
    "Inside it has been staged with restraint — white kitchen, built-ins either side of the fireplace, a green powder room as the one piece of colour.",
    "The cantilever umbrella on the deck is in here because on a July listing, shade is a feature.",
  ],

  images: [
    image("main", "01-house-from-lawn.jpg", "The long cape elevation seen from the lawn"),
    image("main", "02-aerial-overhead.jpg", "Overhead aerial of the house and grounds"),
    image("main", "03-aerial-drive.jpg", "Aerial over the house and drive"),
    image("main", "04-white-kitchen.jpg", "White kitchen with a central island and hood"),
    image("main", "05-living-built-ins.jpg", "Living room with a fireplace between built-ins"),
    image("main", "06-family-sectional.jpg", "Family room with a sectional and windows to the garden"),
    image("main", "07-primary-blue.jpg", "Primary bedroom in soft blue"),
    image("main", "08-primary-bath.jpg", "Primary bath with a double vanity"),
    image("main", "09-powder-green.jpg", "Powder room in deep green"),
    image("main", "10-deck-umbrella.jpg", "The deck with a cantilever umbrella"),
  ],
};
