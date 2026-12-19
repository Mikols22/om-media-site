import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-new-hope-gemmi-5733";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-new-hope-gemmi-5733/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-new-hope-gemmi-5733.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-new-hope-gemmi-5733",
  title: "A Blue-and-White Kitchen — New Hope",
  description:
    "A renovated kitchen in New Hope by Gemmi Construction — blue cabinetry, a white island and a range wall, photographed before the holidays and after.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-27",
      source: { system: "hdphotohub", siteId: 1388816 },
    },
    {
      id: "s1206843",
      label: "December 2023",
      date: "2023-12-11",
      source: { system: "hdphotohub", siteId: 1206843 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "Shot twice: once styled for the holidays, then again in spring for the finished portfolio. Blue-painted cabinets, open shelves and a long island.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Blue-and-White Kitchen — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Blue-and-White Kitchen — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Blue-and-White Kitchen — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Blue-and-White Kitchen — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Blue-and-White Kitchen — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Blue-and-White Kitchen — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A Blue-and-White Kitchen — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A Blue-and-White Kitchen — New Hope — photo 8"),
    image("s1206843", "01-photo-01.jpg", "A Blue-and-White Kitchen — New Hope — photo 1"),
    image("s1206843", "02-photo-02.jpg", "A Blue-and-White Kitchen — New Hope — photo 2"),
    image("s1206843", "03-photo-03.jpg", "A Blue-and-White Kitchen — New Hope — photo 3"),
    image("s1206843", "04-photo-04.jpg", "A Blue-and-White Kitchen — New Hope — photo 4"),
    image("s1206843", "05-photo-05.jpg", "A Blue-and-White Kitchen — New Hope — photo 5"),
    image("s1206843", "06-photo-06.jpg", "A Blue-and-White Kitchen — New Hope — photo 6"),
    image("s1206843", "07-photo-07.jpg", "A Blue-and-White Kitchen — New Hope — photo 7"),
    image("s1206843", "08-photo-08.jpg", "A Blue-and-White Kitchen — New Hope — photo 8"),
  ],
};
