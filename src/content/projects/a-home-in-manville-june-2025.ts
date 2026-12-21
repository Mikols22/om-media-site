import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-manville-june-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-manville-june-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-manville-june-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-manville-june-2025",
  title: "A Charming Cape Cod with a Shaded Deck — Manville",
  description:
    "Real estate photography of a cheerful Cape Cod–style home with a white kitchen and a gazebo-covered deck in Manville, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-23",
      source: { system: "hdphotohub", siteId: 2315919 },
    },
  ],

  locality: "Manville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Manville home in June 2025.",
    "The photos show a welcoming front porch, a white kitchen with an island and open shelving, a bright home office and a backyard deck shaded by a gazebo.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape Cod–style home with tan siding, a dormer and trimmed hedges"),
    image("main", "02-photo-02.jpg", "Front porch with a navy loveseat, blue shutters and a white front door"),
    image("main", "03-photo-03.jpg", "White kitchen with an island, open wood shelving and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with a white vanity, shower curtain and open shelves"),
    image("main", "05-photo-05.jpg", "Home office with a wood desk beneath a window and a peace sign on the wall"),
    image("main", "06-photo-06.jpg", "Unfinished basement with exposed joists and utility space"),
    image("main", "07-photo-07.jpg", "Deck with a dining set under an orange gazebo canopy"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck and wide green lawn"),
  ],
};
