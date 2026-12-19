import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-center-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-center-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-center-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-center-st-doylestown",
  title: "1 Center St, Doylestown",
  description:
    "1 Center St in Doylestown — listing photography for Clinton Polchan, March 2026.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2026",
      date: "2026-03-23",
      source: { system: "hdphotohub", siteId: 2884169 },
    },
    {
      id: "s2610673",
      label: "October 2025",
      date: "2025-10-20",
      source: { system: "hdphotohub", siteId: 2610673 },
    },
    {
      id: "s2178564",
      label: "May 2025",
      date: "2025-05-03",
      source: { system: "hdphotohub", siteId: 2178564 },
    },
    {
      id: "s2056014",
      label: "March 2025",
      date: "2025-03-19",
      source: { system: "hdphotohub", siteId: 2056014 },
    },
  ],

  address: "1 Center St, Doylestown, PA",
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
    "Photographed for Clinton Polchan's listing in March 2026: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1 Center St, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "1 Center St, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "1 Center St, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "1 Center St, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "1 Center St, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "1 Center St, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "1 Center St, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "1 Center St, Doylestown — photo 8"),
    image("s2610673", "01-photo-01.jpg", "1 Center St, Doylestown — photo 1"),
    image("s2610673", "02-photo-02.jpg", "1 Center St, Doylestown — photo 2"),
    image("s2610673", "03-photo-03.jpg", "1 Center St, Doylestown — photo 3"),
    image("s2610673", "04-photo-04.jpg", "1 Center St, Doylestown — photo 4"),
    image("s2610673", "05-photo-05.jpg", "1 Center St, Doylestown — photo 5"),
    image("s2610673", "06-photo-06.jpg", "1 Center St, Doylestown — photo 6"),
    image("s2610673", "07-photo-07.jpg", "1 Center St, Doylestown — photo 7"),
    image("s2610673", "08-photo-08.jpg", "1 Center St, Doylestown — photo 8"),
    image("s2178564", "01-photo-01.jpg", "1 Center St, Doylestown — photo 1"),
    image("s2178564", "02-photo-02.jpg", "1 Center St, Doylestown — photo 2"),
    image("s2178564", "03-photo-03.jpg", "1 Center St, Doylestown — photo 3"),
    image("s2178564", "04-photo-04.jpg", "1 Center St, Doylestown — photo 4"),
    image("s2178564", "05-photo-05.jpg", "1 Center St, Doylestown — photo 5"),
    image("s2056014", "01-photo-01.jpg", "1 Center St, Doylestown — photo 1"),
    image("s2056014", "02-photo-02.jpg", "1 Center St, Doylestown — photo 2"),
    image("s2056014", "03-photo-03.jpg", "1 Center St, Doylestown — photo 3"),
    image("s2056014", "04-photo-04.jpg", "1 Center St, Doylestown — photo 4"),
    image("s2056014", "05-photo-05.jpg", "1 Center St, Doylestown — photo 5"),
    image("s2056014", "06-photo-06.jpg", "1 Center St, Doylestown — photo 6"),
    image("s2056014", "07-photo-07.jpg", "1 Center St, Doylestown — photo 7"),
    image("s2056014", "08-photo-08.jpg", "1 Center St, Doylestown — photo 8"),
  ],
};
