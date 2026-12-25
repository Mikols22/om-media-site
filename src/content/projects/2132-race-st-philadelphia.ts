import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2132-race-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2132-race-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2132-race-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2132-race-st-philadelphia",
  title: "2132 Race St, Philadelphia",
  description:
    "Real estate photography of 2132 Race St, a modern Philadelphia home with skyline views, a sleek kitchen and a roof deck, listed by Valerie Patterson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-24",
      source: { system: "hdphotohub", siteId: 1056823 },
    },
  ],

  address: "2132 Race St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in July 2023.",
    "The photos show sweeping Center City skyline views, a modern kitchen with dark counters and wood cabinetry, a blue accent living room and a rooftop that looks out over the lit-up towers at dusk.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the Philadelphia skyline"),
    image("main", "02-photo-02.jpg", "Work area with dark counters and window view"),
    image("main", "03-photo-03.jpg", "Modern kitchen with wood cabinets and dark counters"),
    image("main", "04-photo-04.jpg", "Open living area with kitchen and wood floors"),
    image("main", "05-photo-05.jpg", "Bedroom with white bedding and window"),
    image("main", "06-photo-06.jpg", "Living room with blue accent wall, sofa and wall-mounted TV"),
    image("main", "07-photo-07.jpg", "Bathroom with wood vanity and large mirror"),
    image("main", "08-photo-08.jpg", "Rooftop view of the city skyline at dusk"),
  ],
};
