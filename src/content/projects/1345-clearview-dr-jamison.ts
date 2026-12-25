import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1345-clearview-dr-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1345-clearview-dr-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1345-clearview-dr-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1345-clearview-dr-jamison",
  title: "1345 Clearview Dr, Jamison",
  description:
    "Real estate photography of 1345 Clearview Dr, a white colonial with landscaped gardens and a sweeping lawn in Jamison, PA, listed by Laurie Dau and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-28",
      source: { system: "hdphotohub", siteId: 1029081 },
    },
  ],

  address: "1345 Clearview Dr, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Jamison listing in June 2023.",
    "Highlights include a white colonial on a manicured lawn, aerial views of rolling green grounds, a pale-blue dining room, a beamed family room and a long double vanity.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with a broad front lawn"),
    image("main", "02-photo-02.jpg", "Aerial view of the rolling green property"),
    image("main", "03-photo-03.jpg", "Landscaped garden with rounded shrubs"),
    image("main", "04-photo-04.jpg", "Dining room with pale-blue walls and fireplace"),
    image("main", "05-photo-05.jpg", "Family room with patterned rug and TV"),
    image("main", "06-photo-06.jpg", "Beamed room with windows and desk"),
    image("main", "07-photo-07.jpg", "Bathroom with long double vanity"),
    image("main", "08-photo-08.jpg", "Open lawn bordered by trees"),
  ],
};
