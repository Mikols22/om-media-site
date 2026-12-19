import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-fairview-heights-phillipsburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-fairview-heights-phillipsburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-fairview-heights-phillipsburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-fairview-heights-phillipsburg",
  title: "3 Fairview Heights, Phillipsburg",
  description:
    "3 Fairview Heights in Phillipsburg — listing photography for Devon LeCompte, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-15",
      source: { system: "hdphotohub", siteId: 1137803 },
    },
  ],

  address: "3 Fairview Heights, Phillipsburg, NJ",
  locality: "Phillipsburg, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Devon LeCompte's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3 Fairview Heights, Phillipsburg — photo 1"),
    image("main", "02-photo-02.jpg", "3 Fairview Heights, Phillipsburg — photo 2"),
    image("main", "03-photo-03.jpg", "3 Fairview Heights, Phillipsburg — photo 3"),
    image("main", "04-photo-04.jpg", "3 Fairview Heights, Phillipsburg — photo 4"),
    image("main", "05-photo-05.jpg", "3 Fairview Heights, Phillipsburg — photo 5"),
    image("main", "06-photo-06.jpg", "3 Fairview Heights, Phillipsburg — photo 6"),
    image("main", "07-photo-07.jpg", "3 Fairview Heights, Phillipsburg — photo 7"),
    image("main", "08-photo-08.jpg", "3 Fairview Heights, Phillipsburg — photo 8"),
  ],
};
