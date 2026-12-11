import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/401-s-main-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/401-s-main-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/401-s-main-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmvjppjtv0001jp077oto20k1. */
export const project: Project = {
  slug: "401-s-main-st-doylestown",
  title: "401 S Main St, Doylestown",
  description:
    "A commercial building on South Main Street, photographed from the air with the site, the parking and the Route 202 frontage marked on the frames.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-10-22",
      source: { system: "crm", projectId: "cmvjppjtv0001jp077oto20k1" },
    },
  ],

  address: "401 S Main St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Commercial real estate photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
      company: "Kurfiss Sotheby's International Realty",
    },
  ],

  intro: [
    "Commercial property is sold on location and parking, not on finishes, so this is an aerial job with annotation rather than a walk-through.",
    "Three of the frames carry labels drawn onto them — the borough boundary, the address, and the Route 202 corridor — because a buyer or a tenant broker is reading these as a site plan, not a photograph.",
    "The rest is the building itself: frontage, entrance, parking, and a straight-down frame showing the whole footprint.",
  ],

  images: [
    image("main", "01-aerial-site.jpg", "Aerial over the building and its car park"),
    image("main", "02-annotated-borough.jpg", "Annotated aerial marking the site within Doylestown Borough"),
    image("main", "03-annotated-route-202.jpg", "Annotated aerial marking the Route 202 corridor"),
    image("main", "04-aerial-parking.jpg", "The building and parking from the air"),
    image("main", "05-aerial-lawn.jpg", "The building from above with its lawn"),
    image("main", "06-frontage.jpg", "The frontage and parking at ground level"),
    image("main", "07-entrance.jpg", "The entrance elevation"),
    image("main", "08-side-elevation.jpg", "The building from the side"),
    image("main", "09-overhead.jpg", "Straight-down aerial of the roof and parking"),
    image("main", "10-approach.jpg", "Aerial over the approach road"),
  ],
};
