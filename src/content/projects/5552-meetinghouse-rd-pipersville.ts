import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5552-meetinghouse-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5552-meetinghouse-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5552-meetinghouse-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5552-meetinghouse-rd-pipersville",
  title: "5552 Meetinghouse Rd, Pipersville",
  description:
    "5552 Meetinghouse Rd in Pipersville — listing photography for Ali Jankowski, April 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-08",
      source: { system: "hdphotohub", siteId: 1357519 },
    },
  ],

  address: "5552 Meetinghouse Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in April 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5552 Meetinghouse Rd, Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "5552 Meetinghouse Rd, Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "5552 Meetinghouse Rd, Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "5552 Meetinghouse Rd, Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "5552 Meetinghouse Rd, Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "5552 Meetinghouse Rd, Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "5552 Meetinghouse Rd, Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "5552 Meetinghouse Rd, Pipersville — photo 8"),
  ],
};
