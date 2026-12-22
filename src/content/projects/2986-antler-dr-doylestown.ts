import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2986-antler-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2986-antler-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2986-antler-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2986-antler-dr-doylestown",
  title: "2986 Antler Dr, Doylestown",
  description:
    "Real estate photography of 2986 Antler Dr, a home with a stone fireplace family room and a wooded backyard in Doylestown, PA, listed by Marissa Holmes and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-02",
      source: { system: "hdphotohub", siteId: 1758994 },
    },
  ],

  address: "2986 Antler Dr, Doylestown, PA",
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
    "OM Media photographed 2986 Antler Dr in October 2024.",
    "The photos show a long driveway in a leafy setting, a dining room with a wood table, a family room with a stone fireplace, refreshed bathrooms and a backyard patio among tall trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long driveway leading to the home under tall trees"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table and chandelier"),
    image("main", "03-photo-03.jpg", "Family room with a stone fireplace wall and ceiling fan"),
    image("main", "04-photo-04.jpg", "Bright room with neutral carpet and a bench"),
    image("main", "05-photo-05.jpg", "Bathroom with a dark vanity and framed mirror"),
    image("main", "06-photo-06.jpg", "Bathroom with a white double vanity"),
    image("main", "07-photo-07.jpg", "Backyard patio with seating among trees"),
    image("main", "08-photo-08.jpg", "Rear of the home with a wide lawn and trees"),
  ],
};
