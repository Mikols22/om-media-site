import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2614-s-bancroft-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2614-s-bancroft-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2614-s-bancroft-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2614-s-bancroft-st-philadelphia",
  title: "2614 S Bancroft St, Philadelphia",
  description:
    "Real estate photography of 2614 S Bancroft St, a brick rowhome with an open living and dining room, a rear patio and a roof deck with skyline views in South Philadelphia, PA, listed by Juliana Martell. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-28",
      source: { system: "hdphotohub", siteId: 480326 },
    },
  ],

  address: "2614 S Bancroft St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2614 S Bancroft St in February 2022.",
    "The photos show the Philadelphia skyline from the roof, a brick facade, an open main floor with wood floors, a finished lower level and a furnished roof deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Philadelphia skyline seen from the rooftop"),
    image("main", "02-photo-02.jpg", "Brick rowhome facade with a front stoop"),
    image("main", "03-photo-03.jpg", "Open living and dining room with wood floors and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Rear patio with a back door and grill"),
    image("main", "05-photo-05.jpg", "Finished lower level with a bar counter and stairs"),
    image("main", "06-photo-06.jpg", "Bathroom with a pedestal sink"),
    image("main", "07-photo-07.jpg", "Bathroom with a vanity, toilet and blue shower curtain"),
    image("main", "08-photo-08.jpg", "Roof deck with a table overlooking neighboring rooftops"),
  ],
};
