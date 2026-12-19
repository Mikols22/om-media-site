import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/260-w-ashland-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/260-w-ashland-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/260-w-ashland-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "260-w-ashland-st-doylestown",
  title: "260 W Ashland St, Doylestown",
  description:
    "260 W Ashland St in Doylestown — listing photography for Clinton Polchan, February 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-03",
      source: { system: "hdphotohub", siteId: 470236 },
    },
    {
      id: "s338295",
      label: "August 2021",
      date: "2021-08-04",
      source: { system: "hdphotohub", siteId: 338295 },
    },
  ],

  address: "260 W Ashland St, Doylestown, PA",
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
    "Photographed for Clinton Polchan's listing in February 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "260 W Ashland St, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "260 W Ashland St, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "260 W Ashland St, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "260 W Ashland St, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "260 W Ashland St, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "260 W Ashland St, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "260 W Ashland St, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "260 W Ashland St, Doylestown — photo 8"),
    image("s338295", "01-photo-01.jpg", "260 W Ashland St, Doylestown — photo 1"),
    image("s338295", "02-photo-02.jpg", "260 W Ashland St, Doylestown — photo 2"),
    image("s338295", "03-photo-03.jpg", "260 W Ashland St, Doylestown — photo 3"),
    image("s338295", "04-photo-04.jpg", "260 W Ashland St, Doylestown — photo 4"),
    image("s338295", "05-photo-05.jpg", "260 W Ashland St, Doylestown — photo 5"),
    image("s338295", "06-photo-06.jpg", "260 W Ashland St, Doylestown — photo 6"),
    image("s338295", "07-photo-07.jpg", "260 W Ashland St, Doylestown — photo 7"),
    image("s338295", "08-photo-08.jpg", "260 W Ashland St, Doylestown — photo 8"),
  ],
};
