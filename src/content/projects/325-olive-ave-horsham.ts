import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/325-olive-ave-horsham";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/325-olive-ave-horsham/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/325-olive-ave-horsham.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "325-olive-ave-horsham",
  title: "325 Olive Ave, Horsham",
  description:
    "Real estate photography of 325 Olive Ave, a family home on a wooded lot in Horsham, PA, listed by Kurt Marhefka.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2026",
      date: "2026-03-25",
      source: { system: "hdphotohub", siteId: 2828836 },
    },
  ],

  address: "325 Olive Ave, Horsham, PA",
  locality: "Horsham, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Horsham home in March 2026.",
    "The set walks through the eat-in kitchen, family room, bedrooms and baths, and shows the deep wooded backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of 325 Olive Ave with a long driveway"),
    image("main", "02-photo-02.jpg", "Home set among mature trees"),
    image("main", "03-photo-03.jpg", "Eat-in kitchen with wood cabinets"),
    image("main", "04-photo-04.jpg", "Family room with sectional seating"),
    image("main", "05-photo-05.jpg", "Bath with a double vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with a dark bed frame"),
    image("main", "07-photo-07.jpg", "Bath vanity and shower"),
    image("main", "08-photo-08.jpg", "Wooded backyard"),
  ],
};
