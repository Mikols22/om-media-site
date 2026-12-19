import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/201-stryker-road-lopatcong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/201-stryker-road-lopatcong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/201-stryker-road-lopatcong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "201-stryker-road-lopatcong",
  title: "201 Stryker Road, Lopatcong",
  description:
    "201 Stryker Road in Lopatcong — listing photography for Larken Associates, November 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-03",
      source: { system: "hdphotohub", siteId: 773306 },
    },
  ],

  address: "201 Stryker Road, Lopatcong, NJ",
  locality: "Lopatcong, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Larken Associates's listing in November 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "201 Stryker Road, Lopatcong — photo 1"),
    image("main", "02-photo-02.jpg", "201 Stryker Road, Lopatcong — photo 2"),
    image("main", "03-photo-03.jpg", "201 Stryker Road, Lopatcong — photo 3"),
    image("main", "04-photo-04.jpg", "201 Stryker Road, Lopatcong — photo 4"),
    image("main", "05-photo-05.jpg", "201 Stryker Road, Lopatcong — photo 5"),
    image("main", "06-photo-06.jpg", "201 Stryker Road, Lopatcong — photo 6"),
    image("main", "07-photo-07.jpg", "201 Stryker Road, Lopatcong — photo 7"),
    image("main", "08-photo-08.jpg", "201 Stryker Road, Lopatcong — photo 8"),
  ],
};
