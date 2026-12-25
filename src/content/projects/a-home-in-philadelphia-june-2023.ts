import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-june-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-june-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-june-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-june-2023",
  title: "A Sleek Designer Residence with Custom Walnut Millwork — Philadelphia",
  description:
    "Interior photography of a contemporary Philadelphia residence with custom walnut cabinetry, sculptural furniture and minimalist baths, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-29",
      source: { system: "hdphotohub", siteId: 1017601 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia residence in June 2023.",
    "The photos highlight warm walnut built-ins and kitchen millwork, a curved blue sofa, a vertical slat screen and refined bathroom details.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long hallway with art and wood floors"),
    image("main", "02-photo-02.jpg", "Black-and-white vertical slat screen"),
    image("main", "03-photo-03.jpg", "Living room with curved blue sofa and built-in shelving"),
    image("main", "04-photo-04.jpg", "Walnut built-in cabinetry with display shelves"),
    image("main", "05-photo-05.jpg", "Open kitchen with walnut cabinets and black accents"),
    image("main", "06-photo-06.jpg", "Bathroom vanity with walnut cabinet and backlit mirror"),
    image("main", "07-photo-07.jpg", "Bathroom corner with pendant light and dark counter"),
    image("main", "08-photo-08.jpg", "Black wall-mounted fixture on a white wall"),
  ],
};
