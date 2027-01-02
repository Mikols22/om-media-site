import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1232-wilshire-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1232-wilshire-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1232-wilshire-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1232-wilshire-dr-yardley",
  title: "1232 Wilshire Dr, Yardley",
  description:
    "Real estate photography of 1232 Wilshire Dr, a stone-front colonial with an open kitchen and fireplace family room in Yardley, PA, listed by Martin Millner. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-12",
      source: { system: "hdphotohub", siteId: 223089 },
    },
  ],

  address: "1232 Wilshire Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1232 Wilshire Dr for Martin Millner in March 2021.",
    "The photos show a stone-trimmed entry, a kitchen with a blue island, a fireplace family room with a vaulted staircase and a twilight exterior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with stone accents and a front lawn"),
    image("main", "02-photo-02.jpg", "Front entry with a black door framed by stone"),
    image("main", "03-photo-03.jpg", "Dining room with a crystal chandelier"),
    image("main", "04-photo-04.jpg", "Kitchen with a blue island, farmhouse sink and view to the breakfast area"),
    image("main", "05-photo-05.jpg", "Family room with a fireplace, ceiling fan and open staircase"),
    image("main", "06-photo-06.jpg", "Sunny sitting room with patterned armchairs and a floor mirror"),
    image("main", "07-photo-07.jpg", "Bedroom with a ceiling fan and neutral decor"),
    image("main", "08-photo-08.jpg", "Colonial exterior glowing at twilight"),
  ],
};
