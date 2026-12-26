import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6429-pa-412-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6429-pa-412-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6429-pa-412-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6429-pa-412-riegelsville",
  title: "6429 PA-412, Riegelsville",
  description:
    "Real estate photography of 6429 PA-412, a farmhouse with a wraparound porch on open acreage in Riegelsville, PA, listed by Beth Danese and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-07",
      source: { system: "hdphotohub", siteId: 877438 },
    },
  ],

  address: "6429 PA-412, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6429 PA-412 in March 2023.",
    "The listing shows a farmhouse with a wraparound porch, a white kitchen with a dining table, a navy home office, a living room with a stone fireplace and grand piano, and aerial views of the surrounding fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse with a wraparound porch in Riegelsville"),
    image("main", "02-photo-02.jpg", "White kitchen and dining area with a pendant light"),
    image("main", "03-photo-03.jpg", "Bathroom with a wood vanity and glass shower"),
    image("main", "04-photo-04.jpg", "Navy home office with a desk and French doors"),
    image("main", "05-photo-05.jpg", "Bathroom with a double vanity and window"),
    image("main", "06-photo-06.jpg", "Living room with a stone fireplace and grand piano"),
    image("main", "07-photo-07.jpg", "Aerial view of the property and surrounding fields"),
    image("main", "08-photo-08.jpg", "Covered porch with wicker dining and lounge seating"),
  ],
};
