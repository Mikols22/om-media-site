import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8808-1st-ave-stone-harbor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8808-1st-ave-stone-harbor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8808-1st-ave-stone-harbor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8808-1st-ave-stone-harbor",
  title: "8808 1st Ave, Stone Harbor",
  description:
    "Real estate photography of 8808 1st Ave, a crisp white coastal home with a private pool, rooftop deck and bay views in Stone Harbor, NJ, listed by Nicholas Giuffre. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-13",
      source: { system: "hdphotohub", siteId: 578058 },
    },
  ],

  address: "8808 1st Ave, Stone Harbor, NJ",
  locality: "Stone Harbor, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nicholas Giuffre",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 8808 1st Ave in May 2022.",
    "The photos capture a pool deck with loungers and a cabana, a bright living room with a linear fireplace, a patterned-tile bar and a furnished rooftop deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White modern coastal home with a garage on a Stone Harbor street"),
    image("main", "02-photo-02.jpg", "Coastal artwork above white beadboard paneling"),
    image("main", "03-photo-03.jpg", "Woven chair and basket beside a sunny window"),
    image("main", "04-photo-04.jpg", "Rear pool and spa with lounge chairs and a white cabana"),
    image("main", "05-photo-05.jpg", "Living room with a grey sectional, linear fireplace and walls of windows"),
    image("main", "06-photo-06.jpg", "Balcony seating with a view over the water"),
    image("main", "07-photo-07.jpg", "Wet bar with navy cabinets and a bold blue-and-white tile backsplash"),
    image("main", "08-photo-08.jpg", "Rooftop deck with outdoor seating and views over neighboring rooftops"),
  ],
};
