import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/182-w-court-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/182-w-court-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/182-w-court-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "182-w-court-st-doylestown",
  title: "182 W Court St, Doylestown",
  description:
    "Real estate photography of 182 W Court St, a classic home in Doylestown, PA, listed by Clinton Polchan — photographed in 2022 and 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-31",
      source: { system: "hdphotohub", siteId: 2627671 },
    },
    {
      id: "s819781",
      label: "December 2022",
      date: "2022-12-19",
      source: { system: "hdphotohub", siteId: 819781 },
    },
  ],

  address: "182 W Court St, Doylestown, PA",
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
    "OM Media photographed this Doylestown home in December 2022 and again in October 2025.",
    "The sets cover the gabled exterior, hardwood rooms, an exposed-brick bath, a finished lower level and a deep backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Gabled home at 182 W Court St"),
    image("main", "02-photo-02.jpg", "Bright room with hardwood floors"),
    image("main", "03-photo-03.jpg", "Bath with an exposed brick wall"),
    image("main", "04-photo-04.jpg", "Hall with arched doorway"),
    image("main", "05-photo-05.jpg", "Detached garage and side yard"),
    image("main", "06-photo-06.jpg", "Two-car garage"),
    image("main", "07-photo-07.jpg", "Side of the home and backyard"),
    image("main", "08-photo-08.jpg", "Glass shower with stone tile"),
    image("s819781", "01-photo-01.jpg", "Front walk and porch"),
    image("s819781", "02-photo-02.jpg", "Finished lower level"),
    image("s819781", "03-photo-03.jpg", "Stair to the lower level"),
    image("s819781", "04-photo-04.jpg", "Bonus room with warm walls"),
    image("s819781", "05-photo-05.jpg", "Finished lower-level room"),
    image("s819781", "06-photo-06.jpg", "Built-in cabinet in the hall"),
    image("s819781", "07-photo-07.jpg", "Red powder room"),
    image("s819781", "08-photo-08.jpg", "Rear patio and covered porch"),
  ],
};
