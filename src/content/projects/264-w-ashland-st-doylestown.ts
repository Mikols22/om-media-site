import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/264-w-ashland-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/264-w-ashland-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/264-w-ashland-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "264-w-ashland-st-doylestown",
  title: "264 W Ashland St, Doylestown",
  description:
    "264 W Ashland St in Doylestown — listing photography for Clinton Polchan, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-03",
      source: { system: "hdphotohub", siteId: 363280 },
    },
  ],

  address: "264 W Ashland St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "264 W Ashland St, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "264 W Ashland St, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "264 W Ashland St, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "264 W Ashland St, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "264 W Ashland St, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "264 W Ashland St, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "264 W Ashland St, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "264 W Ashland St, Doylestown — photo 8"),
  ],
};
