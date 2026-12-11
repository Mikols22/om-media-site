import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/17c-long-beach-blvd";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/17c-long-beach-blvd/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/17c-long-beach-blvd.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpe88f680003js04scnle82m. */
export const project: Project = {
  slug: "17c-long-beach-blvd",
  title: "17C Long Beach Blvd, Long Beach",
  description:
    "An oceanfront house on Long Beach Island, shot at sunrise, at dusk and from the roof deck with the Atlantic along the whole horizon.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-08",
      source: { system: "crm", projectId: "cmpe88f680003js04scnle82m" },
    },
  ],

  address: "17C Long Beach Blvd, Long Beach, NJ",
  locality: "Long Beach Island, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Twilight photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Directly on the beach, so the sun comes up out of the water in front of it and goes down over the bay behind. Both are in this set because on an oceanfront house the light is half of what you are selling.",
    "Four storeys with decks on every one, a pool at ground level and a covered rooftop deck at the top.",
    "Inside it is white and pale oak with the ocean through every window on the ocean side.",
  ],

  images: [
    image("main", "01-sunrise.jpg", "Sunrise over the Atlantic behind the house"),
    image("main", "02-twilight.jpg", "The house lit at dusk from the beach side"),
    image("main", "03-pool-deck.jpg", "The pool deck with the ocean beyond"),
    image("main", "04-curved-stair.jpg", "The stair seen from directly above"),
    image("main", "05-living-ocean.jpg", "Living room with the ocean filling the windows"),
    image("main", "06-kitchen-ocean.jpg", "The kitchen island with the ocean view behind"),
    image("main", "07-rooftop-deck.jpg", "The covered rooftop deck under its timber ceiling"),
    image("main", "08-deck-dunes.jpg", "A deck looking out over the dunes"),
    image("main", "09-fire-pit.jpg", "The fire-pit lounge at dusk"),
    image("main", "10-open-ocean.jpg", "The open Atlantic from the top of the house"),
  ],
};
