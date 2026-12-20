import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/201-stryker-road-lopatcong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/201-stryker-road-lopatcong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/201-stryker-road-lopatcong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "201-stryker-road-lopatcong",
  title: "201 Stryker Road, Lopatcong",
  description:
    "Photography of a Larken Associates shopping centre at 201 Stryker Road, Lopatcong, NJ — aerials, storefronts and parking.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-03",
      source: { system: "hdphotohub", siteId: 773306 },
    },
  ],

  address: "201 Stryker Road, Lopatcong, NJ",
  locality: "Lopatcong, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lopatcong retail centre for Larken Associates in November 2022.",
    "Drone views place the centre among the surrounding communities, and ground-level frames show the storefronts and gabled architecture.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the shopping centre and community"),
    image("main", "02-photo-02.jpg", "Drone view of the area and roads"),
    image("main", "03-photo-03.jpg", "Gabled roofline over the storefronts"),
    image("main", "04-photo-04.jpg", "Shopping centre and parking from above"),
    image("main", "05-photo-05.jpg", "Storefront row with parking"),
    image("main", "06-photo-06.jpg", "Retail centre from the parking lot"),
    image("main", "07-photo-07.jpg", "Gabled storefront building"),
    image("main", "08-photo-08.jpg", "Shopfronts under a clock tower"),
  ],
};
