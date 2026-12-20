import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartment-community-clifton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartment-community-clifton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartment-community-clifton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbuw65035k3mnp1uhhu356. */
export const project: Project = {
  slug: "apartment-community-clifton",
  title: "An Apartment Community — Clifton",
  description:
    "Marketing photography for an apartment community in Clifton — the building, the fitness centre and the model apartments.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-06-20",
      source: { system: "crm", projectId: "cmnnbuw65035k3mnp1uhhu356" },
    },
  ],

  locality: "Clifton, NJ",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gabby Fattori Communities",
      role: "Client",
    },
  ],

  intro: [
    "A leasing shoot rather than a listing. The job is to show what a prospective tenant gets: the building from the street, the amenities they are paying for, and a model apartment they can picture themselves in.",
    "The fitness centre is the frame that does the most work in this set. It is the amenity people compare between buildings, and it photographs badly unless you shoot it with the window wall behind rather than in front.",
    "Model apartments are shot bright and neutral, because the tenant is imagining their own things in them.",
  ],

  images: [
    image("main", "01-building.jpg", "The apartment building from the street"),
    image("main", "02-building-street.jpg", "The building and its approach"),
    image("main", "03-fitness-centre.jpg", "The fitness centre with its window wall"),
    image("main", "04-fitness-far-end.jpg", "The fitness centre from the far end"),
    image("main", "05-model-living.jpg", "A model apartment living room"),
    image("main", "06-model-living-desk.jpg", "The living room with a desk and seating"),
    image("main", "07-model-kitchen.jpg", "The kitchen with granite counters"),
    image("main", "08-model-bedroom.jpg", "A model bedroom"),
    image("main", "09-model-bath.jpg", "The bathroom with a double vanity"),
    image("main", "10-entrance.jpg", "The building entrance under its canopy"),
  ],
};
