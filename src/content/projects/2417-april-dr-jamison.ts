import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2417-april-dr-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2417-april-dr-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2417-april-dr-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2417-april-dr-jamison",
  title: "2417 April Dr, Jamison",
  description:
    "Real estate photography of 2417 April Dr, a white colonial with a chef's kitchen, a home gym and a covered patio in Jamison, PA, listed by Stacy Hilman and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-22",
      source: { system: "hdphotohub", siteId: 1131605 },
    },
  ],

  address: "2417 April Dr, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2417 April Dr in September 2023.",
    "The photos show a white colonial on a manicured lawn, a bright living room, a white kitchen with a professional range and pot filler, a family room under a vaulted beamed ceiling, a home gym and a covered patio overlooking the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a manicured front lawn"),
    image("main", "02-photo-02.jpg", "Living room with white walls and comfortable seating"),
    image("main", "03-photo-03.jpg", "White kitchen with a professional range, pot filler and tile backsplash"),
    image("main", "04-photo-04.jpg", "Family room with a vaulted beamed ceiling and fireplace"),
    image("main", "05-photo-05.jpg", "Home gym with equipment and rubber flooring"),
    image("main", "06-photo-06.jpg", "Bedroom with a large window and seating area"),
    image("main", "07-photo-07.jpg", "Covered patio with outdoor sofas overlooking the yard"),
    image("main", "08-photo-08.jpg", "Paver patio with a fire pit and seating"),
  ],
};
