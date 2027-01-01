import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3857-miriam-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3857-miriam-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3857-miriam-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3857-miriam-dr-doylestown",
  title: "3857 Miriam Dr, Doylestown",
  description:
    "Real estate photography of 3857 Miriam Dr, a colonial with a flower-lined porch, pergola patio and finished lower level in Doylestown, PA, listed by Robyn O'Hara.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-26",
      source: { system: "hdphotohub", siteId: 276734 },
    },
  ],

  address: "3857 Miriam Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3857 Miriam Dr in Doylestown in May 2021.",
    "A front porch edged with flowers, a family room with a fireplace and built-ins, a lower-level game room and a stone patio under a pergola stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial with a flower-lined front porch"),
    image("main", "02-photo-02.jpg", "Living room with blue sofas, a piano and drapes"),
    image("main", "03-photo-03.jpg", "Family room with leather sofas and a fireplace with built-ins"),
    image("main", "04-photo-04.jpg", "Finished lower level with a foosball table and TV"),
    image("main", "05-photo-05.jpg", "Sitting area with a colourful floral painting"),
    image("main", "06-photo-06.jpg", "Bedroom with a dresser and mirror"),
    image("main", "07-photo-07.jpg", "Stone patio under a pergola behind the home"),
    image("main", "08-photo-08.jpg", "Rear of the home with landscaped beds and lawn"),
  ],
};
