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
    "286 N Shady Retreat Rd in Doylestown — listing photography for Clinton Polchan, December 2024.",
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
    "Photographed for Clinton Polchan's listing in December 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "286 N Shady Retreat Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "286 N Shady Retreat Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "286 N Shady Retreat Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "286 N Shady Retreat Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "286 N Shady Retreat Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "286 N Shady Retreat Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "286 N Shady Retreat Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "286 N Shady Retreat Rd, Doylestown — photo 8"),
  ],
};
