import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/251-n-sproul-rd-broomall";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/251-n-sproul-rd-broomall/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/251-n-sproul-rd-broomall.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "251-n-sproul-rd-broomall",
  title: "251 N Sproul Rd, Broomall",
  description:
    "Real estate photography of 251 N Sproul Rd, a stone farmhouse with a garden patio and a loft-style great room in Broomall, PA, listed by Mark Hildebrand and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-19",
      source: { system: "hdphotohub", siteId: 400260 },
    },
  ],

  address: "251 N Sproul Rd, Broomall, PA",
  locality: "Broomall, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 251 N Sproul Rd for Mark Hildebrand in October 2021. The listing shows a fieldstone house with a flagstone garden patio, an elegant dining room, a two-story great room with a spiral stair and a timber-framed attic.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Flagstone patio in a leafy garden"),
    image("main", "02-photo-02.jpg", "Fieldstone house with a flagstone courtyard"),
    image("main", "03-photo-03.jpg", "Dining room with a chandelier and blue walls"),
    image("main", "04-photo-04.jpg", "Two-story great room with a spiral staircase and loft"),
    image("main", "05-photo-05.jpg", "Laundry room with white appliances"),
    image("main", "06-photo-06.jpg", "Attic with exposed timber rafters"),
    image("main", "07-photo-07.jpg", "Bedroom with twin beds and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Home and driveway on a sunny lawn"),
  ],
};
