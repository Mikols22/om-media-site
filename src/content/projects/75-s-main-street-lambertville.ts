import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/75-s-main-street-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/75-s-main-street-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/75-s-main-street-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "75-s-main-street-lambertville",
  title: "75 S. Main Street, Lambertville",
  description:
    "Real estate photography of 75 S. Main Street, a renovated historic townhouse with a chef's kitchen and open-tread staircase in Lambertville, NJ, listed by Stefan Dahlmark and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-12",
      source: { system: "hdphotohub", siteId: 1002800 },
    },
  ],

  address: "75 S. Main Street, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Lambertville listing in June 2023.",
    "The photos show a classic stucco façade on Main Street, a kitchen with a statement range hood, marble island and gold chandelier, light oak floors throughout, a brass bed under a sunny window and a detached garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic townhouse façade on Main Street"),
    image("main", "02-photo-02.jpg", "Kitchen with statement range hood, island and chandelier"),
    image("main", "03-photo-03.jpg", "Kitchen island with brass faucet beside the staircase"),
    image("main", "04-photo-04.jpg", "Living room with fireplace and French doors"),
    image("main", "05-photo-05.jpg", "Bright room with light oak floors and doorways"),
    image("main", "06-photo-06.jpg", "Bedroom with brass bed and window"),
    image("main", "07-photo-07.jpg", "Open-tread staircase from above"),
    image("main", "08-photo-08.jpg", "Detached white garage with green door"),
  ],
};
