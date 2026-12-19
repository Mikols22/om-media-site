import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/431-stamets-rd-milford";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/431-stamets-rd-milford/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/431-stamets-rd-milford.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "431-stamets-rd-milford",
  title: "431 Stamets Rd, Milford",
  description:
    "431 Stamets Rd in Milford — listing photography for Caryn Black, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-12",
      source: { system: "hdphotohub", siteId: 952482 },
    },
    {
      id: "s393379",
      label: "November 2021",
      date: "2021-11-03",
      source: { system: "hdphotohub", siteId: 393379 },
    },
  ],

  address: "431 Stamets Rd, Milford, NJ",
  locality: "Milford, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caryn Black's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "431 Stamets Rd, Milford — photo 1"),
    image("main", "02-photo-02.jpg", "431 Stamets Rd, Milford — photo 2"),
    image("main", "03-photo-03.jpg", "431 Stamets Rd, Milford — photo 3"),
    image("main", "04-photo-04.jpg", "431 Stamets Rd, Milford — photo 4"),
    image("main", "05-photo-05.jpg", "431 Stamets Rd, Milford — photo 5"),
    image("main", "06-photo-06.jpg", "431 Stamets Rd, Milford — photo 6"),
    image("main", "07-photo-07.jpg", "431 Stamets Rd, Milford — photo 7"),
    image("main", "08-photo-08.jpg", "431 Stamets Rd, Milford — photo 8"),
    image("s393379", "01-photo-01.jpg", "431 Stamets Rd, Milford — photo 1"),
    image("s393379", "02-photo-02.jpg", "431 Stamets Rd, Milford — photo 2"),
    image("s393379", "03-photo-03.jpg", "431 Stamets Rd, Milford — photo 3"),
    image("s393379", "04-photo-04.jpg", "431 Stamets Rd, Milford — photo 4"),
    image("s393379", "05-photo-05.jpg", "431 Stamets Rd, Milford — photo 5"),
    image("s393379", "06-photo-06.jpg", "431 Stamets Rd, Milford — photo 6"),
    image("s393379", "07-photo-07.jpg", "431 Stamets Rd, Milford — photo 7"),
    image("s393379", "08-photo-08.jpg", "431 Stamets Rd, Milford — photo 8"),
  ],
};
