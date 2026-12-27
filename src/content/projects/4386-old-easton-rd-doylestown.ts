import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4386-old-easton-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4386-old-easton-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4386-old-easton-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4386-old-easton-rd-doylestown",
  title: "4386 Old Easton Rd, Doylestown",
  description:
    "Real estate photography of 4386 Old Easton Rd, a home with warm wood panelling and a vintage-style kitchen on a wooded lot in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2022",
      date: "2022-08-03",
      source: { system: "hdphotohub", siteId: 677562 },
    },
  ],

  address: "4386 Old Easton Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4386 Old Easton Rd in August 2022.",
    "The photos show rooms with knotty wood panelling and exposed beams, a wood kitchen with a yellow backsplash and a home surrounded by greenery.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Room with floral wallpaper and wood cabinetry"),
    image("main", "02-photo-02.jpg", "Room with wood panelling and white doors"),
    image("main", "03-photo-03.jpg", "Living room with wood panelling and hardwood floors"),
    image("main", "04-photo-04.jpg", "Room with exposed beams, a piano and wood kitchen"),
    image("main", "05-photo-05.jpg", "Room with wood panelling and windows"),
    image("main", "06-photo-06.jpg", "Home among leafy trees"),
    image("main", "07-photo-07.jpg", "Wood kitchen with a yellow backsplash"),
    image("main", "08-photo-08.jpg", "Aerial view of the home among trees"),
  ],
};
