import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-collegeville-may-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-collegeville-may-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-collegeville-may-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-collegeville-may-2023",
  title: "A Family Home with a Pool — Collegeville",
  description:
    "Real estate photography of a two-storey family home in Collegeville, PA, with a stone fireplace, a finished lower level and a community pool, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-03",
      source: { system: "hdphotohub", siteId: 945307 },
    },
  ],

  locality: "Collegeville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Collegeville home in May 2023.",
    "The photos show a bright living room with a fireplace, a warm wood kitchen, a finished lower level with a gym and playroom, and a sparkling community pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey home with a front porch and green lawn in Collegeville"),
    image("main", "02-photo-02.jpg", "Living room with a white fireplace, ceiling fan and sofa"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, white appliances and a tiled backsplash"),
    image("main", "04-photo-04.jpg", "Finished lower level with a seating area and treadmill"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity and a tub with a tiled surround"),
    image("main", "06-photo-06.jpg", "Staircase with a wood banister and a window"),
    image("main", "07-photo-07.jpg", "Community pool surrounded by lounge chairs and trees"),
    image("main", "08-photo-08.jpg", "Finished lower-level playroom with blue carpet and shelves of toys"),
  ],
};
