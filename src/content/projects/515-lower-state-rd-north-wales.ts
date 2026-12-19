import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/515-lower-state-rd-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/515-lower-state-rd-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/515-lower-state-rd-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "515-lower-state-rd-north-wales",
  title: "515 Lower State Rd, North Wales",
  description:
    "515 Lower State Rd in North Wales — listing photography for Dana Lansing, July 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-13",
      source: { system: "hdphotohub", siteId: 658053 },
    },
  ],

  address: "515 Lower State Rd, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dana Lansing's listing in July 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "515 Lower State Rd, North Wales — photo 1"),
    image("main", "02-photo-02.jpg", "515 Lower State Rd, North Wales — photo 2"),
    image("main", "03-photo-03.jpg", "515 Lower State Rd, North Wales — photo 3"),
    image("main", "04-photo-04.jpg", "515 Lower State Rd, North Wales — photo 4"),
    image("main", "05-photo-05.jpg", "515 Lower State Rd, North Wales — photo 5"),
    image("main", "06-photo-06.jpg", "515 Lower State Rd, North Wales — photo 6"),
    image("main", "07-photo-07.jpg", "515 Lower State Rd, North Wales — photo 7"),
    image("main", "08-photo-08.jpg", "515 Lower State Rd, North Wales — photo 8"),
  ],
};
