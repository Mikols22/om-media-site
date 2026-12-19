import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/102-brierley-ct-downingtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/102-brierley-ct-downingtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/102-brierley-ct-downingtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "102-brierley-ct-downingtown",
  title: "102 Brierley Ct, Downingtown",
  description:
    "102 Brierley Ct in Downingtown — listing photography for Mark Hildebrand, May 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-06",
      source: { system: "hdphotohub", siteId: 258873 },
    },
  ],

  address: "102 Brierley Ct, Downingtown, PA",
  locality: "Downingtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mark Hildebrand",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mark Hildebrand's listing in May 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "102 Brierley Ct, Downingtown — photo 1"),
    image("main", "02-photo-02.jpg", "102 Brierley Ct, Downingtown — photo 2"),
    image("main", "03-photo-03.jpg", "102 Brierley Ct, Downingtown — photo 3"),
    image("main", "04-photo-04.jpg", "102 Brierley Ct, Downingtown — photo 4"),
    image("main", "05-photo-05.jpg", "102 Brierley Ct, Downingtown — photo 5"),
    image("main", "06-photo-06.jpg", "102 Brierley Ct, Downingtown — photo 6"),
    image("main", "07-photo-07.jpg", "102 Brierley Ct, Downingtown — photo 7"),
    image("main", "08-photo-08.jpg", "102 Brierley Ct, Downingtown — photo 8"),
  ],
};
