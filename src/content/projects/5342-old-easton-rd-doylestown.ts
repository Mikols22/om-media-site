import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5342-old-easton-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5342-old-easton-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5342-old-easton-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5342-old-easton-rd-doylestown",
  title: "5342 Old Easton Rd, Doylestown",
  description:
    "5342 Old Easton Rd in Doylestown — listing photography for Marissa Holmes, October 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-18",
      source: { system: "hdphotohub", siteId: 1180991 },
    },
    {
      id: "s753282",
      label: "October 2022",
      date: "2022-10-01",
      source: { system: "hdphotohub", siteId: 753282 },
    },
  ],

  address: "5342 Old Easton Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Marissa Holmes's listing in October 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5342 Old Easton Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "5342 Old Easton Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "5342 Old Easton Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "5342 Old Easton Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "5342 Old Easton Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "5342 Old Easton Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "5342 Old Easton Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "5342 Old Easton Rd, Doylestown — photo 8"),
    image("s753282", "01-photo-01.jpg", "5342 Old Easton Rd, Doylestown — photo 1"),
    image("s753282", "02-photo-02.jpg", "5342 Old Easton Rd, Doylestown — photo 2"),
    image("s753282", "03-photo-03.jpg", "5342 Old Easton Rd, Doylestown — photo 3"),
    image("s753282", "04-photo-04.jpg", "5342 Old Easton Rd, Doylestown — photo 4"),
    image("s753282", "05-photo-05.jpg", "5342 Old Easton Rd, Doylestown — photo 5"),
  ],
};
