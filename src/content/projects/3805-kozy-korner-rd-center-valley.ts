import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3805-kozy-korner-rd-center-valley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3805-kozy-korner-rd-center-valley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3805-kozy-korner-rd-center-valley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3805-kozy-korner-rd-center-valley",
  title: "3805 Kozy Korner Rd, Center Valley",
  description:
    "3805 Kozy Korner Rd in Center Valley — listing photography for Katie Werner, September 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-28",
      source: { system: "hdphotohub", siteId: 746498 },
    },
  ],

  address: "3805 Kozy Korner Rd, Center Valley, PA",
  locality: "Center Valley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katie Werner's listing in September 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3805 Kozy Korner Rd, Center Valley — photo 1"),
    image("main", "02-photo-02.jpg", "3805 Kozy Korner Rd, Center Valley — photo 2"),
    image("main", "03-photo-03.jpg", "3805 Kozy Korner Rd, Center Valley — photo 3"),
    image("main", "04-photo-04.jpg", "3805 Kozy Korner Rd, Center Valley — photo 4"),
    image("main", "05-photo-05.jpg", "3805 Kozy Korner Rd, Center Valley — photo 5"),
    image("main", "06-photo-06.jpg", "3805 Kozy Korner Rd, Center Valley — photo 6"),
    image("main", "07-photo-07.jpg", "3805 Kozy Korner Rd, Center Valley — photo 7"),
    image("main", "08-photo-08.jpg", "3805 Kozy Korner Rd, Center Valley — photo 8"),
  ],
};
