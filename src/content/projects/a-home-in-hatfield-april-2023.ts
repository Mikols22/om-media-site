import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-hatfield-april-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-hatfield-april-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-hatfield-april-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-hatfield-april-2023",
  title: "A Fresh Colonial on a Wooded Lot — Hatfield",
  description:
    "Real estate photography of a refreshed colonial home on a wooded lot with a stream in Hatfield, PA, with a fireplace and modern baths, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-04",
      source: { system: "hdphotohub", siteId: 913180 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Hatfield home in April 2023.",
    "The photos show a colonial facade, crisp updated bathrooms with black fixtures, a living room with a stone-surround fireplace and aerial views of the wooded lot and stream.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a front lawn in Hatfield"),
    image("main", "02-photo-02.jpg", "Bathroom with a black vanity and sliding shower door"),
    image("main", "03-photo-03.jpg", "Open room with grey wood-look floors and a window"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and sliding doors"),
    image("main", "05-photo-05.jpg", "Lower level with a laundry area and white walls"),
    image("main", "06-photo-06.jpg", "Bathroom with a double vanity and tiled shower"),
    image("main", "07-photo-07.jpg", "Aerial view of the home on its wooded lot"),
    image("main", "08-photo-08.jpg", "Stream running through the wooded back of the property"),
  ],
};
