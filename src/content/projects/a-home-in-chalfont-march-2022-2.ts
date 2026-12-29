import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-march-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-march-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-march-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-march-2022-2",
  title: "A Country Home with Split-Rail Pastures — Chalfont",
  description:
    "Photography of a country home with split-rail fenced pastures, a skylit vaulted bedroom and a rich red family room in Chalfont, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-22",
      source: { system: "hdphotohub", siteId: 490518 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont country home in March 2022.",
    "The photos show split-rail fencing along open fields, a sage green bedroom, a vaulted suite with skylights, a kitchen and dining area with a chandelier and a cozy family room with deep red walls.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Split-rail fence along an open grassy field"),
    image("main", "02-photo-02.jpg", "Entry hallway with wood floors and a door to the yard"),
    image("main", "03-photo-03.jpg", "Bedroom with sage green walls and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Vaulted bedroom with skylights and glass doors"),
    image("main", "05-photo-05.jpg", "Vaulted dressing area with a chandelier and wardrobe"),
    image("main", "06-photo-06.jpg", "Kitchen and dining area with a wood table and chandelier"),
    image("main", "07-photo-07.jpg", "Family room with deep red walls and a leather sofa"),
    image("main", "08-photo-08.jpg", "Long tree-lined driveway between fenced fields"),
  ],
};
