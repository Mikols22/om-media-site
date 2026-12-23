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
  title: "New Roofs from Above — Bucks County",
  description:
    "Aerial and exterior photography of roofing projects across Bucks County, PA — new cedar, slate-look and metal roofs on homes and barns — photographed by OM Media.",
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
    "OM Media photographed these roofing projects between December 2021 and November 2023.",
    "The drone and ground photos show fresh cedar shake, slate-look and standing-seam metal roofs on stone homes, lakeside houses, red barns and white colonials.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Large home with a new gray roof"),
    image("main", "02-photo-02.jpg", "Stone home with a gabled roof"),
    image("main", "03-photo-03.jpg", "Close-up of slate-look roof tiles"),
    image("main", "04-photo-04.jpg", "Home with a steep gabled roof"),
    image("main", "05-photo-05.jpg", "Roof edge with a black gutter"),
    image("main", "06-photo-06.jpg", "Aerial view of a roof and backyard"),
    image("s1056409", "01-photo-01.jpg", "Long white home with a new roof"),
    image("s1056409", "02-photo-02.jpg", "Close-up of cedar shake roofing"),
    image("s1056409", "03-photo-03.jpg", "Roof valley detail on a white home"),
    image("s1056409", "04-photo-04.jpg", "Aerial view of a large home with a new roof"),
    image("s1056409", "05-photo-05.jpg", "Aerial view of a white home's roofline"),
    image("s1056409", "06-photo-06.jpg", "Aerial view of a stone home's roof"),
    image("s776198", "01-photo-01.jpg", "Home with a steep roof overlooking a lake"),
    image("s776198", "02-photo-02.jpg", "Roof with a half-round window overlooking the water"),
    image("s776198", "03-photo-03.jpg", "White home with a new shingle roof"),
    image("s776198", "04-photo-04.jpg", "Home with a roof among autumn trees"),
    image("s776198", "05-photo-05.jpg", "Close-up of a cedar roof peak"),
    image("s776198", "06-photo-06.jpg", "Cedar-roofed home with fall foliage"),
    image("s774431", "01-photo-01.jpg", "Aerial view of a dark roof among trees"),
    image("s774431", "02-photo-02.jpg", "Red barn with a new metal roof"),
    image("s774431", "03-photo-03.jpg", "Close-up of a dark metal roof"),
    image("s774431", "04-photo-04.jpg", "Pink home with a new roof among trees"),
    image("s774431", "05-photo-05.jpg", "Overhead view of a pink home's roof"),
    image("s774431", "06-photo-06.jpg", "Red barn and outbuilding on a lawn"),
    image("s440416", "01-photo-01.jpg", "White colonial with a new orange roof"),
    image("s440416", "02-photo-02.jpg", "White colonial with dormers and a new roof"),
    image("s440416", "03-photo-03.jpg", "Aerial view of a home among autumn trees"),
    image("s440416", "04-photo-04.jpg", "White home with a new orange roof"),
    image("s440416", "05-photo-05.jpg", "White colonial with dormers among trees"),
    image("s440416", "06-photo-06.jpg", "Aerial view of a white colonial's new roof"),
  ],
};
