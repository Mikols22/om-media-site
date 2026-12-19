import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/irish-meetinghouse-rd-bedminster-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/irish-meetinghouse-rd-bedminster-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/irish-meetinghouse-rd-bedminster-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "irish-meetinghouse-rd-bedminster-township",
  title: "Irish Meetinghouse Rd, Bedminster Township",
  description:
    "Irish Meetinghouse Rd in Bedminster Township — listing photography for Cary Simons, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-04",
      source: { system: "hdphotohub", siteId: 335938 },
    },
  ],

  address: "Irish Meetinghouse Rd, Bedminster Township, PA",
  locality: "Bedminster Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Irish Meetinghouse Rd, Bedminster Township — photo 1"),
    image("main", "02-photo-02.jpg", "Irish Meetinghouse Rd, Bedminster Township — photo 2"),
    image("main", "03-photo-03.jpg", "Irish Meetinghouse Rd, Bedminster Township — photo 3"),
    image("main", "04-photo-04.jpg", "Irish Meetinghouse Rd, Bedminster Township — photo 4"),
    image("main", "05-photo-05.jpg", "Irish Meetinghouse Rd, Bedminster Township — photo 5"),
    image("main", "06-photo-06.jpg", "Irish Meetinghouse Rd, Bedminster Township — photo 6"),
    image("main", "07-photo-07.jpg", "Irish Meetinghouse Rd, Bedminster Township — photo 7"),
    image("main", "08-photo-08.jpg", "Irish Meetinghouse Rd, Bedminster Township — photo 8"),
  ],
};
