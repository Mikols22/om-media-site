import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/200-e-hillcrest-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/200-e-hillcrest-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/200-e-hillcrest-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "200-e-hillcrest-ave-philadelphia",
  title: "200 E Hillcrest Ave, Philadelphia",
  description:
    "Real estate photography of 200 E Hillcrest Ave, a white colonial with a glass conservatory, a white kitchen and a terraced garden in Philadelphia, PA, listed by Kim Whetzel and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-13",
      source: { system: "hdphotohub", siteId: 2043998 },
    },
  ],

  address: "200 E Hillcrest Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 200 E Hillcrest Ave in Philadelphia in March 2025.",
    "The photos show the white colonial among evergreens, an open dining area, a white kitchen with a farmhouse sink, a glass-roofed conservatory, baths with vessel sinks and a pedestal sink, and a long green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a garage among evergreens"),
    image("main", "02-photo-02.jpg", "Open dining area with French doors to the garden"),
    image("main", "03-photo-03.jpg", "White kitchen with black counters, farmhouse sink and stainless appliances"),
    image("main", "04-photo-04.jpg", "Glass-roofed conservatory looking out to the trees"),
    image("main", "05-photo-05.jpg", "Bathroom with double vessel sinks and a striped feature wall"),
    image("main", "06-photo-06.jpg", "Bathroom with a pedestal sink and framed prints"),
    image("main", "07-photo-07.jpg", "Long green lawn and stone path behind the house"),
    image("main", "08-photo-08.jpg", "Family room with floral sofas and a media cabinet"),
  ],
};
