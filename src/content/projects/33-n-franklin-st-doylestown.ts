import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/33-n-franklin-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/33-n-franklin-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/33-n-franklin-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "33-n-franklin-st-doylestown",
  title: "33 N Franklin St, Doylestown",
  description:
    "Real estate photography of 33 N Franklin St, a historic home with a two-story porch and detached garage in Doylestown, PA, listed by Clinton Polchan and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-29",
      source: { system: "hdphotohub", siteId: 1521611 },
    },
  ],

  address: "33 N Franklin St, Doylestown, PA",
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
    "OM Media photographed 33 N Franklin St in June 2024.",
    "The photos show a historic home with a wraparound porch and gardens, a kitchen with wood cabinets, a red-walled living room, a bedroom with an iron bed, a covered front porch and a detached two-car garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Historic home with a two-story porch and landscaped yard"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets, stainless appliances and a breakfast table"),
    image("main", "03-photo-03.jpg", "Living room with a red accent wall and leather sofa"),
    image("main", "04-photo-04.jpg", "Bedroom with an iron bed and dark dresser"),
    image("main", "05-photo-05.jpg", "Arched doorway into a family room"),
    image("main", "06-photo-06.jpg", "Wall-mounted thermostat panel"),
    image("main", "07-photo-07.jpg", "Covered front porch with green trim and a black door"),
    image("main", "08-photo-08.jpg", "Detached two-car garage with green doors"),
  ],
};
