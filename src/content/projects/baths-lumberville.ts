import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/baths-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/baths-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/baths-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "baths-lumberville",
  title: "Elegant Navy and Oak Baths — Lumberville",
  description:
    "Interior photography of two renovated bathrooms in Lumberville, PA, with navy and oak vanities, brushed-brass fixtures and patterned tile, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-16",
      source: { system: "hdphotohub", siteId: 937062 },
    },
  ],

  locality: "Lumberville, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed these Lumberville bathrooms in May 2023.",
    "The photos show a navy vanity with brass faucet, a bright white shower room, brushed-brass hardware up close and a white oak vanity against blue patterned wallpaper.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Navy vanity with brass faucet and floating shelf"),
    image("main", "02-photo-02.jpg", "White bathroom with glass shower and toilet"),
    image("main", "03-photo-03.jpg", "Close-up of a brushed-brass shower valve"),
    image("main", "04-photo-04.jpg", "White vanity with arched mirror"),
    image("main", "05-photo-05.jpg", "Oak vanity under blue patterned wallpaper"),
    image("main", "06-photo-06.jpg", "Oak vanity and dark patterned floor tile"),
  ],
};
