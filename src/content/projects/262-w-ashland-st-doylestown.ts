import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/262-w-ashland-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/262-w-ashland-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/262-w-ashland-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "262-w-ashland-st-doylestown",
  title: "262 W Ashland St, Doylestown",
  description:
    "262 W Ashland St in Doylestown — listing photography for Clinton Polchan, December 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2022",
      date: "2022-12-19",
      source: { system: "hdphotohub", siteId: 817412 },
    },
  ],

  address: "262 W Ashland St, Doylestown, PA",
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
    "Photographed for Clinton Polchan's listing in December 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "262 W Ashland St, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "262 W Ashland St, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "262 W Ashland St, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "262 W Ashland St, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "262 W Ashland St, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "262 W Ashland St, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "262 W Ashland St, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "262 W Ashland St, Doylestown — photo 8"),
  ],
};
