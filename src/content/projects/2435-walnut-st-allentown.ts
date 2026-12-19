import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2435-walnut-st-allentown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2435-walnut-st-allentown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2435-walnut-st-allentown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2435-walnut-st-allentown",
  title: "2435 Walnut St, Allentown",
  description:
    "2435 Walnut St in Allentown — listing photography for Katie Werner, November 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-17",
      source: { system: "hdphotohub", siteId: 419919 },
    },
  ],

  address: "2435 Walnut St, Allentown, PA",
  locality: "Allentown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katie Werner's listing in November 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2435 Walnut St, Allentown — photo 1"),
    image("main", "02-photo-02.jpg", "2435 Walnut St, Allentown — photo 2"),
    image("main", "03-photo-03.jpg", "2435 Walnut St, Allentown — photo 3"),
    image("main", "04-photo-04.jpg", "2435 Walnut St, Allentown — photo 4"),
    image("main", "05-photo-05.jpg", "2435 Walnut St, Allentown — photo 5"),
    image("main", "06-photo-06.jpg", "2435 Walnut St, Allentown — photo 6"),
    image("main", "07-photo-07.jpg", "2435 Walnut St, Allentown — photo 7"),
    image("main", "08-photo-08.jpg", "2435 Walnut St, Allentown — photo 8"),
  ],
};
