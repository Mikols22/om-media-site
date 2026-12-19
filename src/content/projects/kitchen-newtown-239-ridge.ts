import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-newtown-239-ridge";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-newtown-239-ridge/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-newtown-239-ridge.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-newtown-239-ridge",
  title: "A Statement Kitchen — Newtown",
  description:
    "A kitchen built by Zaveta Custom Homes with cabinetry by Bucks County Cabinetry — a marble waterfall island, black and natural wood and a run of tall windows.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-28",
      source: { system: "hdphotohub", siteId: 1336673 },
    },
    {
      id: "s1275438",
      label: "January 2024",
      date: "2024-01-23",
      source: { system: "hdphotohub", siteId: 1275438 },
    },
    {
      id: "s1146382",
      label: "September 2023",
      date: "2023-09-25",
      source: { system: "hdphotohub", siteId: 1146382 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
    {
      name: "Bucks County Cabinetry & Design",
      role: "Cabinetmaker",
    },
  ],

  intro: [
    "Photographed three times as the house came together: a long marble island, dark cabinetry with timber accents, and the bathrooms and finishes beyond.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Statement Kitchen — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Statement Kitchen — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Statement Kitchen — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Statement Kitchen — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Statement Kitchen — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Statement Kitchen — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Statement Kitchen — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Statement Kitchen — Newtown — photo 8"),
    image("s1275438", "01-photo-01.jpg", "A Statement Kitchen — Newtown — photo 1"),
    image("s1275438", "02-photo-02.jpg", "A Statement Kitchen — Newtown — photo 2"),
    image("s1275438", "03-photo-03.jpg", "A Statement Kitchen — Newtown — photo 3"),
    image("s1275438", "04-photo-04.jpg", "A Statement Kitchen — Newtown — photo 4"),
    image("s1275438", "05-photo-05.jpg", "A Statement Kitchen — Newtown — photo 5"),
    image("s1275438", "06-photo-06.jpg", "A Statement Kitchen — Newtown — photo 6"),
    image("s1275438", "07-photo-07.jpg", "A Statement Kitchen — Newtown — photo 7"),
    image("s1275438", "08-photo-08.jpg", "A Statement Kitchen — Newtown — photo 8"),
    image("s1146382", "01-photo-01.jpg", "A Statement Kitchen — Newtown — photo 1"),
    image("s1146382", "02-photo-02.jpg", "A Statement Kitchen — Newtown — photo 2"),
    image("s1146382", "03-photo-03.jpg", "A Statement Kitchen — Newtown — photo 3"),
    image("s1146382", "04-photo-04.jpg", "A Statement Kitchen — Newtown — photo 4"),
    image("s1146382", "05-photo-05.jpg", "A Statement Kitchen — Newtown — photo 5"),
    image("s1146382", "06-photo-06.jpg", "A Statement Kitchen — Newtown — photo 6"),
    image("s1146382", "07-photo-07.jpg", "A Statement Kitchen — Newtown — photo 7"),
    image("s1146382", "08-photo-08.jpg", "A Statement Kitchen — Newtown — photo 8"),
  ],
};
