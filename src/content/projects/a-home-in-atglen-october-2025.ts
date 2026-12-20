import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-atglen-october-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-atglen-october-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-atglen-october-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-atglen-october-2025",
  title: "A Refreshed Ranch Home — Atglen",
  description:
    "Real estate photography of a freshly renovated ranch home in Atglen, PA, photographed by OM Media in October 2025.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-15",
      source: { system: "hdphotohub", siteId: 2597890 },
    },
  ],

  locality: "Atglen, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Atglen home in October 2025.",
    "A refreshed open kitchen, hardwood floors and a big green yard make it a bright, simple place to settle in.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home on a wide lawn"),
    image("main", "02-photo-02.jpg", "Home from the road with autumn trees"),
    image("main", "03-photo-03.jpg", "Living room with hardwood floors"),
    image("main", "04-photo-04.jpg", "Grey kitchen with stainless appliances"),
    image("main", "05-photo-05.jpg", "Bath with a white vanity"),
    image("main", "06-photo-06.jpg", "Bright bedroom"),
    image("main", "07-photo-07.jpg", "Side yard and home"),
    image("main", "08-photo-08.jpg", "Front entry with grey siding"),
  ],
};
