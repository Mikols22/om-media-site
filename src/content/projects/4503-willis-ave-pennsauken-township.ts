import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4503-willis-ave-pennsauken-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4503-willis-ave-pennsauken-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4503-willis-ave-pennsauken-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4503-willis-ave-pennsauken-township",
  title: "4503 Willis Ave, Pennsauken Township",
  description:
    "Real estate photography of 4503 Willis Ave, a two-story home with an enclosed porch in Pennsauken Township, NJ, listed by Charlie Rushing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-16",
      source: { system: "hdphotohub", siteId: 1980206 },
    },
  ],

  address: "4503 Willis Ave, Pennsauken Township, NJ",
  locality: "Pennsauken Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Charlie Rushing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4503 Willis Ave in February 2025.",
    "The photos show a bright living room, a staircase with wood railings, bedrooms with natural light, a room with exposed ceiling beams and a fenced backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of a two-story home with an enclosed front porch"),
    image("main", "02-photo-02.jpg", "Living room with a sectional sofa, white walls and a large window"),
    image("main", "03-photo-03.jpg", "Staircase with a wood handrail and white walls"),
    image("main", "04-photo-04.jpg", "Bedroom with purple curtains and a red patterned bedspread"),
    image("main", "05-photo-05.jpg", "Bright bedroom with white walls and a window"),
    image("main", "06-photo-06.jpg", "Bathroom with a colorful sunset shower curtain and a wood-framed mirror"),
    image("main", "07-photo-07.jpg", "Room with dark exposed ceiling beams and wood floors"),
    image("main", "08-photo-08.jpg", "Backyard and the rear of the home with a fenced lot"),
  ],
};
