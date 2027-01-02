import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/133-riverwoods-drive-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/133-riverwoods-drive-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/133-riverwoods-drive-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "133-riverwoods-drive-new-hope",
  title: "133 Riverwoods Drive, New Hope",
  description:
    "Real estate photography of 133 Riverwoods Drive, a two-storey colonial with a red front door, open living room and cherry-cabinet kitchen in New Hope, PA, listed by Beth Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-26",
      source: { system: "hdphotohub", siteId: 215492 },
    },
  ],

  address: "133 Riverwoods Drive, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 133 Riverwoods Drive for Beth Danese in February 2021.",
    "The photos show a sunny living room with large windows, a kitchen with cherry cabinets and stainless appliances, and the home's private backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey colonial with a two-car garage in winter"),
    image("main", "02-photo-02.jpg", "Front entry with a red door"),
    image("main", "03-photo-03.jpg", "Living room with black leather sofas and large windows"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets, granite counters and stainless appliances"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and window"),
    image("main", "06-photo-06.jpg", "Home office corner with a desk and chair"),
    image("main", "07-photo-07.jpg", "Rear of the home with a patio and tall trees"),
    image("main", "08-photo-08.jpg", "Backyard view of the home in the snow"),
  ],
};
