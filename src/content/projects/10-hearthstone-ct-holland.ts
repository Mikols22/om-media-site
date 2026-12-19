import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-hearthstone-ct-holland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-hearthstone-ct-holland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-hearthstone-ct-holland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-hearthstone-ct-holland",
  title: "10 Hearthstone Ct, Holland",
  description:
    "10 Hearthstone Ct in Holland — listing photography for Clinton Polchan, April 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-13",
      source: { system: "hdphotohub", siteId: 531209 },
    },
  ],

  address: "10 Hearthstone Ct, Holland, PA",
  locality: "Holland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in April 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "10 Hearthstone Ct, Holland — photo 1"),
    image("main", "02-photo-02.jpg", "10 Hearthstone Ct, Holland — photo 2"),
    image("main", "03-photo-03.jpg", "10 Hearthstone Ct, Holland — photo 3"),
    image("main", "04-photo-04.jpg", "10 Hearthstone Ct, Holland — photo 4"),
    image("main", "05-photo-05.jpg", "10 Hearthstone Ct, Holland — photo 5"),
    image("main", "06-photo-06.jpg", "10 Hearthstone Ct, Holland — photo 6"),
    image("main", "07-photo-07.jpg", "10 Hearthstone Ct, Holland — photo 7"),
    image("main", "08-photo-08.jpg", "10 Hearthstone Ct, Holland — photo 8"),
  ],
};
