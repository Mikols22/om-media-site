import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1233-meadowbank-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1233-meadowbank-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1233-meadowbank-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1233-meadowbank-rd-villanova",
  title: "1233 Meadowbank Rd, Villanova",
  description:
    "Real estate photography of 1233 Meadowbank Rd, a stone manor with a landscaped pool and a stone fireplace in Villanova, PA, listed by Sarah West and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-19",
      source: { system: "hdphotohub", siteId: 1142330 },
    },
  ],

  address: "1233 Meadowbank Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah West",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1233 Meadowbank Rd in September 2023.",
    "The photos show the stone home glowing at twilight, a free-form pool set in rock gardens and mature trees, a living room with a chandelier, a white kitchen, a stone fireplace and a finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone manor glowing with warm light at twilight"),
    image("main", "02-photo-02.jpg", "Stone home above a pool and landscaped grounds"),
    image("main", "03-photo-03.jpg", "Free-form swimming pool surrounded by rock gardens and trees"),
    image("main", "04-photo-04.jpg", "Living room with a chandelier and French doors"),
    image("main", "05-photo-05.jpg", "White kitchen with grey cabinetry and windows"),
    image("main", "06-photo-06.jpg", "Stone fireplace with a crackling fire"),
    image("main", "07-photo-07.jpg", "White staircase with dark treads"),
    image("main", "08-photo-08.jpg", "Finished lower level with carpet and white walls"),
  ],
};
