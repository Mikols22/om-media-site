import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/105-south-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/105-south-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/105-south-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "105-south-dr-newtown",
  title: "105 South Dr, Newtown",
  description:
    "Real estate photography of 105 South Dr, a farmhouse-style home with a wraparound porch and a renovated kitchen and baths in Newtown, PA, listed by Jay Spaziano and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-15",
      source: { system: "hdphotohub", siteId: 2209785 },
    },
  ],

  address: "105 South Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 105 South Dr in Newtown in May 2025.",
    "The photos show a wraparound front porch, a white-and-grey kitchen, marble-look baths with a navy double vanity, a serene bedroom and an outdoor lounge with an umbrella.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Farmhouse-style home with a wraparound porch on a green lawn"),
    image("main", "02-photo-02.jpg", "Powder room with marble-look tile and a pedestal sink"),
    image("main", "03-photo-03.jpg", "Kitchen with white uppers, grey lowers and stainless appliances"),
    image("main", "04-photo-04.jpg", "Bathroom with a navy double vanity, round mirrors and plants"),
    image("main", "05-photo-05.jpg", "Bedroom with a navy tufted headboard and grey walls"),
    image("main", "06-photo-06.jpg", "Dining area with a round table and kitchen beyond"),
    image("main", "07-photo-07.jpg", "Patio lounge with sofas and a large umbrella"),
    image("main", "08-photo-08.jpg", "Covered porch with white railings and potted plants"),
  ],
};
