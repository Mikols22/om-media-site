import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/42-meade-rd-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/42-meade-rd-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/42-meade-rd-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "42-meade-rd-ambler",
  title: "42 Meade Rd, Ambler",
  description:
    "42 Meade Rd in Ambler — listing photography for Rachel Crowl-McGrath, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-23",
      source: { system: "hdphotohub", siteId: 627917 },
    },
  ],

  address: "42 Meade Rd, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Rachel Crowl-McGrath's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "42 Meade Rd, Ambler — photo 1"),
    image("main", "02-photo-02.jpg", "42 Meade Rd, Ambler — photo 2"),
    image("main", "03-photo-03.jpg", "42 Meade Rd, Ambler — photo 3"),
    image("main", "04-photo-04.jpg", "42 Meade Rd, Ambler — photo 4"),
    image("main", "05-photo-05.jpg", "42 Meade Rd, Ambler — photo 5"),
    image("main", "06-photo-06.jpg", "42 Meade Rd, Ambler — photo 6"),
    image("main", "07-photo-07.jpg", "42 Meade Rd, Ambler — photo 7"),
  ],
};
