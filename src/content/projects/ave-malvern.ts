import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/ave-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/ave-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/ave-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "ave-malvern",
  title: "AVE Malvern",
  description:
    "Amenities and model apartments at AVE Malvern — the resort-style pool at dusk, the lounge and the kitchens.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-11",
      source: { system: "hdphotohub", siteId: 1613990 },
    },
  ],

  locality: "Malvern, PA",

  industries: ["commercial", "hospitality"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "AVE Communities",
      role: "Client",
    },
  ],

  intro: [
    "Apartment marketing lives on the amenities, so the pool leads, lit at twilight with its fountains running; the clubroom and model units follow.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "AVE Malvern — photo 1"),
    image("main", "02-photo-02.jpg", "AVE Malvern — photo 2"),
    image("main", "03-photo-03.jpg", "AVE Malvern — photo 3"),
    image("main", "04-photo-04.jpg", "AVE Malvern — photo 4"),
    image("main", "05-photo-05.jpg", "AVE Malvern — photo 5"),
    image("main", "06-photo-06.jpg", "AVE Malvern — photo 6"),
    image("main", "07-photo-07.jpg", "AVE Malvern — photo 7"),
    image("main", "08-photo-08.jpg", "AVE Malvern — photo 8"),
  ],
};
