import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2892-street-rd-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2892-street-rd-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2892-street-rd-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2892-street-rd-warrington",
  title: "2892 Street Rd., Warrington",
  description:
    "2892 Street Rd. in Warrington — listing photography for Robyn O'Hara, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-06",
      source: { system: "hdphotohub", siteId: 263973 },
    },
  ],

  address: "2892 Street Rd., Warrington, PA",
  locality: "Warrington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Robyn O'Hara's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2892 Street Rd., Warrington — photo 1"),
    image("main", "02-photo-02.jpg", "2892 Street Rd., Warrington — photo 2"),
    image("main", "03-photo-03.jpg", "2892 Street Rd., Warrington — photo 3"),
    image("main", "04-photo-04.jpg", "2892 Street Rd., Warrington — photo 4"),
    image("main", "05-photo-05.jpg", "2892 Street Rd., Warrington — photo 5"),
    image("main", "06-photo-06.jpg", "2892 Street Rd., Warrington — photo 6"),
    image("main", "07-photo-07.jpg", "2892 Street Rd., Warrington — photo 7"),
    image("main", "08-photo-08.jpg", "2892 Street Rd., Warrington — photo 8"),
  ],
};
