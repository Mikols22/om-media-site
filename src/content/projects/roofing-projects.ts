import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/roofing-projects";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/roofing-projects/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/roofing-projects.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "roofing-projects",
  title: "Roofing Projects",
  description:
    "Roofing work photographed from the air — new cedar, slate-look and metal roofs on houses across the region.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-09",
      source: { system: "hdphotohub", siteId: 1206708 },
    },
    {
      id: "s1056409",
      label: "October 2023",
      date: "2023-10-11",
      source: { system: "hdphotohub", siteId: 1056409 },
    },
    {
      id: "s776198",
      label: "November 2022",
      date: "2022-11-08",
      source: { system: "hdphotohub", siteId: 776198 },
    },
    {
      id: "s774431",
      label: "November 2022",
      date: "2022-11-03",
      source: { system: "hdphotohub", siteId: 774431 },
    },
    {
      id: "s440416",
      label: "December 2021",
      date: "2021-12-15",
      source: { system: "hdphotohub", siteId: 440416 },
    },
  ],

  locality: "Bucks County, PA",

  industries: ["commercial"],
  services: ["Aerial photography", "Architectural photography"],


  intro: [
    "A roof is best seen from above. These were shot by drone to show the finished work: the lines, the flashing and how the new roof sits on the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Roofing Projects — photo 1"),
    image("main", "02-photo-02.jpg", "Roofing Projects — photo 2"),
    image("main", "03-photo-03.jpg", "Roofing Projects — photo 3"),
    image("main", "04-photo-04.jpg", "Roofing Projects — photo 4"),
    image("main", "05-photo-05.jpg", "Roofing Projects — photo 5"),
    image("main", "06-photo-06.jpg", "Roofing Projects — photo 6"),
    image("s1056409", "01-photo-01.jpg", "Roofing Projects — photo 1"),
    image("s1056409", "02-photo-02.jpg", "Roofing Projects — photo 2"),
    image("s1056409", "03-photo-03.jpg", "Roofing Projects — photo 3"),
    image("s1056409", "04-photo-04.jpg", "Roofing Projects — photo 4"),
    image("s1056409", "05-photo-05.jpg", "Roofing Projects — photo 5"),
    image("s1056409", "06-photo-06.jpg", "Roofing Projects — photo 6"),
    image("s776198", "01-photo-01.jpg", "Roofing Projects — photo 1"),
    image("s776198", "02-photo-02.jpg", "Roofing Projects — photo 2"),
    image("s776198", "03-photo-03.jpg", "Roofing Projects — photo 3"),
    image("s776198", "04-photo-04.jpg", "Roofing Projects — photo 4"),
    image("s776198", "05-photo-05.jpg", "Roofing Projects — photo 5"),
    image("s776198", "06-photo-06.jpg", "Roofing Projects — photo 6"),
    image("s774431", "01-photo-01.jpg", "Roofing Projects — photo 1"),
    image("s774431", "02-photo-02.jpg", "Roofing Projects — photo 2"),
    image("s774431", "03-photo-03.jpg", "Roofing Projects — photo 3"),
    image("s774431", "04-photo-04.jpg", "Roofing Projects — photo 4"),
    image("s774431", "05-photo-05.jpg", "Roofing Projects — photo 5"),
    image("s774431", "06-photo-06.jpg", "Roofing Projects — photo 6"),
    image("s440416", "01-photo-01.jpg", "Roofing Projects — photo 1"),
    image("s440416", "02-photo-02.jpg", "Roofing Projects — photo 2"),
    image("s440416", "03-photo-03.jpg", "Roofing Projects — photo 3"),
    image("s440416", "04-photo-04.jpg", "Roofing Projects — photo 4"),
    image("s440416", "05-photo-05.jpg", "Roofing Projects — photo 5"),
    image("s440416", "06-photo-06.jpg", "Roofing Projects — photo 6"),
  ],
};
