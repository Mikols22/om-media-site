import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/123-s-franklin-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/123-s-franklin-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/123-s-franklin-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "123-s-franklin-st-doylestown",
  title: "123 S Franklin St, Doylestown",
  description:
    "Real estate photography of 123 S Franklin St, a home with a screened gazebo in Doylestown, PA, listed by Clinton Polchan.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2025",
      date: "2025-08-14",
      source: { system: "hdphotohub", siteId: 2462098 },
    },
  ],

  address: "123 S Franklin St, Doylestown, PA",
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
    "OM Media photographed this Doylestown home in August 2025.",
    "Walkable to town, the house has a classic staircase, an aqua bath, a wooded backyard and a screened gazebo.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home at 123 S Franklin St"),
    image("main", "02-photo-02.jpg", "Entry with a white staircase"),
    image("main", "03-photo-03.jpg", "Aqua bath with a white vanity"),
    image("main", "04-photo-04.jpg", "Steps down the wooded yard"),
    image("main", "05-photo-05.jpg", "Screened gazebo with dining set"),
    image("main", "06-photo-06.jpg", "Side entry steps"),
    image("main", "07-photo-07.jpg", "Home and garage from above"),
    image("main", "08-photo-08.jpg", "Bath with framed art"),
  ],
};
