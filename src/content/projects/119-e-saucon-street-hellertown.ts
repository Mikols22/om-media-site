import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/119-e-saucon-street-hellertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/119-e-saucon-street-hellertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/119-e-saucon-street-hellertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "119-e-saucon-street-hellertown",
  title: "119 E Saucon Street, Hellertown",
  description:
    "119 E Saucon Street in Hellertown — listing photography for Beth Danese, March 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-24",
      source: { system: "hdphotohub", siteId: 230035 },
    },
  ],

  address: "119 E Saucon Street, Hellertown, PA",
  locality: "Hellertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in March 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "119 E Saucon Street, Hellertown — photo 1"),
    image("main", "02-photo-02.jpg", "119 E Saucon Street, Hellertown — photo 2"),
    image("main", "03-photo-03.jpg", "119 E Saucon Street, Hellertown — photo 3"),
    image("main", "04-photo-04.jpg", "119 E Saucon Street, Hellertown — photo 4"),
    image("main", "05-photo-05.jpg", "119 E Saucon Street, Hellertown — photo 5"),
    image("main", "06-photo-06.jpg", "119 E Saucon Street, Hellertown — photo 6"),
    image("main", "07-photo-07.jpg", "119 E Saucon Street, Hellertown — photo 7"),
    image("main", "08-photo-08.jpg", "119 E Saucon Street, Hellertown — photo 8"),
  ],
};
