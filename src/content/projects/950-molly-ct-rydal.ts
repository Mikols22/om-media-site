import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/950-molly-ct-rydal";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/950-molly-ct-rydal/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/950-molly-ct-rydal.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "950-molly-ct-rydal",
  title: "950 Molly Ct, Rydal",
  description:
    "950 Molly Ct in Rydal — listing photography for Kathy Dirksen, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-09",
      source: { system: "hdphotohub", siteId: 613247 },
    },
  ],

  address: "950 Molly Ct, Rydal, PA",
  locality: "Rydal, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kathy Dirksen",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kathy Dirksen's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "950 Molly Ct, Rydal — photo 1"),
    image("main", "02-photo-02.jpg", "950 Molly Ct, Rydal — photo 2"),
    image("main", "03-photo-03.jpg", "950 Molly Ct, Rydal — photo 3"),
    image("main", "04-photo-04.jpg", "950 Molly Ct, Rydal — photo 4"),
    image("main", "05-photo-05.jpg", "950 Molly Ct, Rydal — photo 5"),
    image("main", "06-photo-06.jpg", "950 Molly Ct, Rydal — photo 6"),
    image("main", "07-photo-07.jpg", "950 Molly Ct, Rydal — photo 7"),
    image("main", "08-photo-08.jpg", "950 Molly Ct, Rydal — photo 8"),
  ],
};
