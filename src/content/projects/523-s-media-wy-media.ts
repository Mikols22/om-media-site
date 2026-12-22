import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/523-s-media-wy-media";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/523-s-media-wy-media/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/523-s-media-wy-media.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "523-s-media-wy-media",
  title: "523 S Media Wy, Media",
  description:
    "Real estate photography of 523 S Media Wy, a newer two-story home with a front porch in Media, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2024",
      date: "2024-12-19",
      source: { system: "hdphotohub", siteId: 1887577 },
    },
  ],

  address: "523 S Media Wy, Media, PA",
  locality: "Media, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 523 S Media Wy in December 2024.",
    "The photos show a two-story home with a covered front porch, a white kitchen with wall ovens and a gas cooktop, a bright bath and hallways, and drone views over the neighborhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a covered front porch and landscaping"),
    image("main", "02-photo-02.jpg", "White kitchen with double wall ovens, a gas cooktop and range hood"),
    image("main", "03-photo-03.jpg", "Bathroom with white tile and a glass shower"),
    image("main", "04-photo-04.jpg", "Bright room with neutral carpet and white walls"),
    image("main", "05-photo-05.jpg", "Upstairs hallway with a white stair railing"),
    image("main", "06-photo-06.jpg", "Front view of the home under a blue sky"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and its rear deck"),
    image("main", "08-photo-08.jpg", "Aerial view of the street and surrounding neighborhood"),
  ],
};
