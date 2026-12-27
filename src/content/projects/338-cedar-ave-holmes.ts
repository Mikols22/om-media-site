import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/338-cedar-ave-holmes";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/338-cedar-ave-holmes/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/338-cedar-ave-holmes.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "338-cedar-ave-holmes",
  title: "338 Cedar Ave, Holmes",
  description:
    "Real estate photography of 338 Cedar Ave, a brick twin with a red kitchen and front porch in Holmes, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2022",
      date: "2022-09-08",
      source: { system: "hdphotohub", siteId: 745861 },
    },
  ],

  address: "338 Cedar Ave, Holmes, PA",
  locality: "Holmes, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 338 Cedar Ave in September 2022.",
    "The photos show a living room with white sofas, a wood kitchen with red walls, bright bathrooms and a front porch overlooking the street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room with white sofas and a staircase"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets and red walls"),
    image("main", "03-photo-03.jpg", "Kitchen with a stainless refrigerator and red walls"),
    image("main", "04-photo-04.jpg", "White bathroom with a sink"),
    image("main", "05-photo-05.jpg", "Bedroom with a window and sheer curtain"),
    image("main", "06-photo-06.jpg", "Bathroom with pale-green walls"),
    image("main", "07-photo-07.jpg", "Front porch with a white railing"),
    image("main", "08-photo-08.jpg", "Brick twin homes along the street"),
  ],
};
