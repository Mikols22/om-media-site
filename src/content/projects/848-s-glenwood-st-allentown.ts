import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/848-s-glenwood-st-allentown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/848-s-glenwood-st-allentown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/848-s-glenwood-st-allentown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "848-s-glenwood-st-allentown",
  title: "848 S Glenwood St, Allentown",
  description:
    "Real estate photography of 848 S Glenwood St, a home with a colorful open living area and blossoming spring trees in Allentown, PA, listed by Bernadette Rabel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-19",
      source: { system: "hdphotohub", siteId: 1399826 },
    },
  ],

  address: "848 S Glenwood St, Allentown, PA",
  locality: "Allentown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Bernadette Rabel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 848 S Glenwood St in April 2024.",
    "The photos show a home with a sunny living room and staircase, a kitchen with wood cabinets and a white breakfast bar, a blue-sofa family room, a light bedroom and pink-blossom trees on a green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Bright living room with a green sofa and staircase"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and a white breakfast bar with stools"),
    image("main", "04-photo-04.jpg", "Family room with a blue sofa and wood floors"),
    image("main", "05-photo-05.jpg", "Bedroom with a wood bench and white walls"),
    image("main", "06-photo-06.jpg", "Room with a wood cabinet and artwork"),
    image("main", "07-photo-07.jpg", "Pink flowering trees in front of the home"),
    image("main", "08-photo-08.jpg", "Home and front lawn on a spring day"),
  ],
};
