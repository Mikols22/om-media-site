import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/raritan-commons-flemington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/raritan-commons-flemington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/raritan-commons-flemington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtbdx00mb3mnps3da46k0. */
export const project: Project = {
  slug: "raritan-commons-flemington",
  title: "Raritan Commons — Flemington",
  description:
    "Architectural and drone photography of Raritan Commons, an office park in Flemington, NJ, for Larken Associates.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-28",
      source: { system: "crm", projectId: "cmnnbtbdx00mb3mnps3da46k0" },
    },
  ],

  locality: "Flemington, NJ",

  industries: ["commercial"],
  services: ["Drone photography", "Architectural photography"],


  intro: [
    "OM Media photographed Raritan Commons in May 2026 for its leasing team.",
    "Aerial views of the brick buildings and wooded grounds are paired with interiors — the lobby lounge, skylit atrium corridor and modern restrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Raritan Commons brick office building from the drive"),
    image("main", "02-photo-02.jpg", "Aerial view of the office park among trees"),
    image("main", "03-photo-03.jpg", "Raritan Commons entrance sign on the lawn"),
    image("main", "04-photo-04.jpg", "Lobby lounge with white chairs and art"),
    image("main", "05-photo-05.jpg", "Modern restroom with wood partitions"),
    image("main", "06-photo-06.jpg", "Bright corridor with elevators"),
    image("main", "07-photo-07.jpg", "Skylit atrium corridor lined with offices"),
    image("main", "08-photo-08.jpg", "Two-storey brick office building"),
    image("main", "09-photo-09.jpg", "Office building and parking under a blue sky"),
    image("main", "10-photo-10.jpg", "Brick and glass entrance detail"),
  ],
};
