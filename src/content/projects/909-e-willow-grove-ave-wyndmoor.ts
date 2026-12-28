import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/909-e-willow-grove-ave-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/909-e-willow-grove-ave-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/909-e-willow-grove-ave-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "909-e-willow-grove-ave-wyndmoor",
  title: "909 E Willow Grove Ave, Wyndmoor",
  description:
    "Real estate photography of a residence at 909 E Willow Grove Ave, a modern brick condominium building in Wyndmoor, PA, listed by Nina Furia and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-20",
      source: { system: "hdphotohub", siteId: 586777 },
    },
  ],

  address: "909 E Willow Grove Ave, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nina Furia",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 909 E Willow Grove Ave in May 2022.",
    "The photos show a modern brick building, open rooms with dark wood floors, a white kitchen with an island, crisp white bathrooms and a bedroom with French doors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern brick condominium building on a tree-lined road"),
    image("main", "02-photo-02.jpg", "Open room with dark wood floors and French doors"),
    image("main", "03-photo-03.jpg", "Living area flowing into the kitchen"),
    image("main", "04-photo-04.jpg", "White kitchen with an island and stainless hood"),
    image("main", "05-photo-05.jpg", "Bathroom with a pedestal sink"),
    image("main", "06-photo-06.jpg", "Bathroom with a round mirror and white vanity"),
    image("main", "07-photo-07.jpg", "Bedroom with French doors and a ceiling fan"),
    image("main", "08-photo-08.jpg", "Hallway beside a black metal grille"),
  ],
};
