import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shopping-centre-fairless-hills-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shopping-centre-fairless-hills-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shopping-centre-fairless-hills-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shopping-centre-fairless-hills-larken",
  title: "A Shopping Centre — Fairless Hills",
  description:
    "Commercial photography of a shopping centre in Fairless Hills, PA, for Larken Associates, photographed by OM Media at ground level and from the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-17",
      source: { system: "hdphotohub", siteId: 1151978 },
    },
  ],

  locality: "Fairless Hills, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed this Fairless Hills shopping centre for Larken Associates in October 2023.",
    "The photos show storefronts including Gabe's under blue standing-seam roofs, a long retail row and aerial views of the centre and its parking field.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Storefront with a blue standing-seam roof and gabled entrance"),
    image("main", "02-photo-02.jpg", "Gabe's storefront with a parked car in front"),
    image("main", "03-photo-03.jpg", "Retail storefronts under a blue metal roofline"),
    image("main", "04-photo-04.jpg", "Wide view of the shopping centre and parking lot"),
    image("main", "05-photo-05.jpg", "Long retail row across an empty parking lot"),
    image("main", "06-photo-06.jpg", "Aerial view of the centre and surrounding roads"),
    image("main", "07-photo-07.jpg", "Aerial view of the full parking field and storefronts"),
    image("main", "08-photo-08.jpg", "Aerial view of the retail building from across the lot"),
  ],
};
