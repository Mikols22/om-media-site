import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2901-street-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2901-street-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2901-street-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2901-street-rd-doylestown",
  title: "2901 Street Rd, Doylestown",
  description:
    "2901 Street Rd in Doylestown — listing photography for Louise Williamson, September 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-02",
      source: { system: "hdphotohub", siteId: 1693365 },
    },
  ],

  address: "2901 Street Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Louise Williamson's listing in September 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2901 Street Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "2901 Street Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "2901 Street Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "2901 Street Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "2901 Street Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "2901 Street Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "2901 Street Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "2901 Street Rd, Doylestown — photo 8"),
  ],
};
