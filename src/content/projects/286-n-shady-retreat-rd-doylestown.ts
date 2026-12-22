import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/286-n-shady-retreat-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/286-n-shady-retreat-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/286-n-shady-retreat-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "286-n-shady-retreat-rd-doylestown",
  title: "286 N Shady Retreat Rd, Doylestown",
  description:
    "Real estate photography of 286 N Shady Retreat Rd, a ranch home on a wooded lot in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2024",
      date: "2024-12-23",
      source: { system: "hdphotohub", siteId: 1893307 },
    },
  ],

  address: "286 N Shady Retreat Rd, Doylestown, PA",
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
    "OM Media photographed 286 N Shady Retreat Rd in December 2024.",
    "The photos show a kitchen with warm wood cabinets, a bright family room, a vintage-tiled bath, a full basement and a ranch home on a wooded lot under fresh snow, including a drone view.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with wood cabinets, white appliances and a chandelier"),
    image("main", "02-photo-02.jpg", "Bright family room with yellow walls and large windows"),
    image("main", "03-photo-03.jpg", "Bathroom with green tile, a wood vanity and a view into the kitchen"),
    image("main", "04-photo-04.jpg", "Unfinished basement with exposed beams and utilities"),
    image("main", "05-photo-05.jpg", "Side of the home with a stone chimney in a snowy yard"),
    image("main", "06-photo-06.jpg", "Rear of the ranch home with a deck in a snowy wooded yard"),
    image("main", "07-photo-07.jpg", "Home set among tall trees with snow on the ground"),
    image("main", "08-photo-08.jpg", "Overhead drone view of the wooded lot"),
  ],
};
