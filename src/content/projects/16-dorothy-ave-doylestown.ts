import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-dorothy-ave-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-dorothy-ave-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-dorothy-ave-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-dorothy-ave-doylestown",
  title: "16 Dorothy Ave, Doylestown",
  description:
    "Real estate photography of 16 Dorothy Ave, a ranch home with a wood stove, a finished lower level and a wide lawn in Doylestown, PA, listed by Marissa Holmes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-08",
      source: { system: "hdphotohub", siteId: 2114134 },
    },
  ],

  address: "16 Dorothy Ave, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 16 Dorothy Ave in Doylestown in April 2025.",
    "The photos show the ranch on a broad green lawn, a living room with a wood stove and hardwood floors, a lilac bath, a kitchen with cherry cabinets, a finished lower level and a laundry room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ranch home on a broad green lawn"),
    image("main", "02-photo-02.jpg", "Entry door with a window onto the lawn"),
    image("main", "03-photo-03.jpg", "Living room with a wood stove, ceiling fan and hardwood floors"),
    image("main", "04-photo-04.jpg", "Bathroom with a lilac wall, tiled shower and soaking tub"),
    image("main", "05-photo-05.jpg", "Kitchen with cherry cabinets and white appliances"),
    image("main", "06-photo-06.jpg", "Finished lower level with carpet and a staircase"),
    image("main", "07-photo-07.jpg", "Laundry room with washer and dryer"),
    image("main", "08-photo-08.jpg", "Rear of the ranch home across the lawn"),
  ],
};
