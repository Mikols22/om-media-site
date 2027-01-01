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
    "Real estate photography of 2892 Street Rd, a refreshed colonial with a white kitchen, new flooring and a large covered carport in Warrington, PA, listed by Robyn O'Hara.",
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
    "OM Media photographed 2892 Street Rd in Warrington in May 2021.",
    "A white colonial on a leafy lot, a bright white kitchen with granite counters, freshly painted grey rooms with new floors and a spacious covered structure stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial on a wooded lot with a driveway"),
    image("main", "02-photo-02.jpg", "Wide green lawn under mature trees"),
    image("main", "03-photo-03.jpg", "Open living area with new flooring and a staircase"),
    image("main", "04-photo-04.jpg", "White kitchen with granite counters and stainless appliances"),
    image("main", "05-photo-05.jpg", "Bright empty room with grey walls and three windows"),
    image("main", "06-photo-06.jpg", "Bathroom with a white vanity and window"),
    image("main", "07-photo-07.jpg", "Empty room with grey walls and a window"),
    image("main", "08-photo-08.jpg", "Large covered open-sided structure with a wood-beamed roof"),
  ],
};
